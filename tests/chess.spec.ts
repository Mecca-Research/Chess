import { test, expect, type Page } from '@playwright/test'
import { storageKey, Match } from '../src/game.ts'
import { scenes } from '../src/scenes.ts'

const square = (page: Page, name: string) => page.locator(`[data-square="${name}"]`)
const history = (page: Page): Promise<string[]> =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).moves, storageKey)
const level = async (page: Page, n: number) => {
  await page.locator('#computer').click()
  await page.getByRole('button', { name: 'Level ' + n + ' ·' }).click()
}
async function start(page: Page, moves: string[] = [], difficulty = 5) {
  const game = new Match()
  game.options.level = difficulty
  for (const move of moves) game.play(move)
  await page.addInitScript(
    ({ key, json }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, json)
    },
    { key: storageKey, json: game.serialize() },
  )
  await page.goto('./')
  await expect(page.locator('#board')).toHaveAttribute('aria-busy', 'false')
}

test('reset asks for confirmation even before the first move', async ({ page }) => {
  await start(page)
  await square(page, 'e2').click()
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  const prompt = page.getByRole('dialog', { name: 'Are you sure?', exact: true })
  await expect(prompt).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(prompt).toBeHidden()
  await expect(square(page, 'e4')).toHaveClass(/target/)
})

test('switch all environments and levels during play, restore and reset', async ({ page }) => {
  test.setTimeout(240_000)
  const errors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (!r.ok() && r.status() !== 304) errors.push(r.url())
  })
  await start(page)
  await square(page, 'e2').click()
  await expect(square(page, 'e4')).toHaveClass(/target/)
  await square(page, 'e5').click()
  expect(await history(page)).toEqual([])
  const engine = page.waitForResponse((r) => r.url().endsWith('stockfish.wasm'))
  await square(page, 'e2').click()
  await square(page, 'e4').click()
  expect((await engine).ok()).toBe(true)
  await expect.poll(() => history(page), { timeout: 10000 }).toHaveLength(2)
  await expect(page.locator('#turn')).toHaveText('Your turn')
  const moves = await history(page)
  expect(moves[0]).toBe('e2e4')
  for (const scene of scenes) {
    await page.getByRole('button', { name: scene.name, exact: true }).click()
    await expect(page.locator('#game')).toHaveAttribute('data-scene', scene.id)
    await expect(page.locator('#game')).toHaveAttribute('data-renderer', 'webgl')
    await expect(page.locator('#viewport')).toHaveAttribute('data-rendered', scene.id)
    expect(await history(page)).toEqual(moves)
  }
  for (let n = 1; n <= 10; n++) {
    await level(page, n)
    await expect(page.locator('#level')).toHaveText('Level ' + n)
    expect(await history(page)).toEqual(moves)
  }
  await page.reload()
  await expect(page.locator('#game')).toHaveAttribute('data-scene', 'space')
  await expect(page.locator('#level')).toHaveText('Level 10')
  expect(await history(page)).toEqual(moves)
  await page.locator('#reset').click()
  await expect(page.getByRole('dialog', { name: 'Are you sure?', exact: true })).toBeVisible()
  await page.locator('#cancel').click()
  expect(await history(page)).toEqual(moves)
  await page.locator('#reset').click()
  await page.locator('#confirm').click()
  expect(await history(page)).toEqual([])
  await expect(page.locator('#game')).toHaveAttribute('data-scene', 'space')
  await expect(page.locator('#level')).toHaveText('Level 10')
  expect(errors).toEqual([])
})

test('change strength during a search and prevent stale replies on undo or reset', async ({ page }) => {
  await start(page, [], 10)
  const play = async () => {
    await square(page, 'd2').click()
    await square(page, 'd4').click()
    await expect(page.locator('#turn')).toHaveText('Thinking…')
  }
  await play()
  await level(page, 4)
  await expect.poll(() => history(page), { timeout: 10000 }).toHaveLength(2)
  await page.locator('#undo').click()
  await level(page, 10)
  await play()
  await page.locator('#undo').click()
  await play()
  await page.locator('#reset').click()
  await page.locator('#confirm').click()
  // Wait past the strongest engine budget so a late reply would be visible.
  await page.waitForTimeout(2900)
  expect(await history(page)).toEqual([])
  await expect(page.locator('#turn')).toHaveText('Your turn')
})

test('refresh while thinking, get a hint and undo with no duplicate moves', async ({ page }) => {
  await start(page, ['e4'])
  await page.reload()
  // Shader compilation during a cold reload can delay the UI independently
  // of the engine worker. Check the history once the restored turn is ready.
  await expect(page.locator('#viewport')).toHaveAttribute('data-rendered', 'city')
  await expect(page.locator('#turn')).toHaveText('Your turn')
  expect(await history(page)).toHaveLength(2)
  await page.locator('#hint').click()
  await expect(page.locator('#toast')).toContainText('Hint ·')
  expect(await history(page)).toHaveLength(2)
  await page.locator('#undo').click()
  expect(await history(page)).toEqual([])
})

test('mouse drag, settings, history and keyboard play', async ({ page }) => {
  await start(page)
  await square(page, 'g1').dragTo(square(page, 'f3'))
  await expect.poll(() => history(page), { timeout: 10000 }).toHaveLength(2)
  await page.locator('#moves').click()
  await expect(page.locator('dialog')).toContainText('Nf3')
  const download = page.waitForEvent('download')
  await page.locator('#download').click()
  expect((await download).suggestedFilename()).toBe('chess.pgn')
  await page.keyboard.press('Escape')
  await page.locator('#settings').click()
  await page.getByRole('switch', { name: 'Straight-on board' }).click()
  await page.locator('#close').click()
  await page.locator('#undo').click()
  await square(page, 'd2').focus()
  for (const key of ['Enter', 'ArrowUp', 'ArrowUp', 'Enter']) await page.keyboard.press(key)
  expect((await history(page))[0]).toBe('d2d4')
})

test('choose an underpromotion and handle a finished game', async ({ page }) => {
  await start(page, ['a4', 'h5', 'a5', 'h4', 'a6', 'h3', 'axb7', 'hxg2'])
  await square(page, 'b7').click()
  await square(page, 'a8').click()
  await page.getByRole('button', { name: 'knight', exact: true }).click()
  expect((await history(page))[8]).toBe('b7a8n')
  await page.locator('#undo').click()
  const game = new Match()
  for (const move of ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'Nf6']) game.play(move)
  await page.evaluate(({ key, json }) => localStorage.setItem(key, json), {
    key: storageKey,
    json: game.serialize(),
  })
  await page.reload()
  await square(page, 'h5').click()
  await square(page, 'f7').click()
  await expect(page.locator('dialog')).toContainText('You win')
  await page.locator('#again').click()
  expect(await history(page)).toEqual([])
})

test.describe('touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test('tap to move, change environment and retain selection', async ({ page }) => {
    await start(page)
    await square(page, 'b1').tap()
    await page.locator('#prev').tap()
    await expect(page.locator('#game')).toHaveAttribute('data-scene', 'space')
    await level(page, 6)
    await square(page, 'c3').tap()
    expect((await history(page))[0]).toBe('b1c3')
    await expect(page.locator('#undo')).toBeInViewport()
    await expect(page.locator('#game')).toBeInViewport({ ratio: 1 })
  })
})

test('all ten levels return legal replies without an engine error', async ({ page }) => {
  test.setTimeout(180000)
  await start(page)
  for (let n = 1; n <= 10; n++) {
    await level(page, n)
    await square(page, 'e2').click()
    await square(page, 'e4').click()
    await expect.poll(() => history(page), { timeout: 10000 }).toHaveLength(2)
    await expect(page.locator('#toast')).not.toContainText('offline')
    const replay = new Match()
    for (const move of await history(page)) replay.play(move)
    expect(replay.chess.turn()).toBe('w')
    await page.locator('#undo').click()
  }
})

test('orbit, zoom and restore preserve selection and projected hit areas', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await start(page)
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', 'webgl')
  await expect(page.locator('#board button')).toHaveCount(64)
  await page.locator('#settings').click()
  await page.getByLabel('Render quality').selectOption('0')
  await page.locator('#close').click()
  await square(page, 'e2').click()
  await page.locator('#camera').click()
  await expect(page.locator('#orbit')).toBeVisible()
  await page.mouse.move(421, 215)
  await page.mouse.down()
  await page.mouse.move(490, 263, { steps: 3 })
  await page.mouse.up()
  await page.mouse.wheel(0, 210)
  await page.locator('[data-shot=table]').click()
  await page.locator('#orbit-next').click()
  await expect(page.locator('#viewport')).toHaveAttribute('data-rendered', 'marble')
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.keyboard.press('Escape')
  await expect(square(page, 'e4')).toHaveClass(/target/)
  await square(page, 'e4').click()
  expect((await history(page))[0]).toBe('e2e4')
  expect(errors).toEqual([])
})

test('the board remains playable without GPU context creation', async ({ page }) => {
  await page.addInitScript(() => {
    const context = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, name: string, ...args: unknown[]) {
        return name === 'webgl2' ? null : Reflect.apply(context, this, [name, ...args])
      },
    })
  })
  await start(page)
  await expect(page.locator('#game')).toHaveAttribute('data-renderer', 'canvas')
  await expect(page.locator('#camera')).toBeHidden()
  await square(page, 'b1').click()
  await square(page, 'c3').click()
  expect((await history(page))[0]).toBe('b1c3')
})
