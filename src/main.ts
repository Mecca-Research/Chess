import './style.css'
import { type Color, type Move, type PieceSymbol } from 'chess.js'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChartNoAxesColumnIncreasing,
  Camera,
  Volume2,
  VolumeX,
  Settings,
  ChessPawn,
  ChessBishop,
  ChessKnight,
  ChessQueen,
  ChessRook,
  ChessKing,
  History,
  Undo2,
  Lightbulb,
  Maximize,
  Minimize,
  RotateCcw,
  X,
  createElement,
  type IconNode,
} from 'lucide'
import { qualityLabels } from './webgl/quality.ts'
import { Board } from './board.ts'
import { Match, storageKey } from './game.ts'
import { Opponent, levels } from './opponent.ts'
import { pieceNames, scenes } from './scenes.ts'
import { loadArt } from './pieces.ts'
import { enableSound, knock } from './audio.ts'

const $ = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!
const button = (id: string) => $<HTMLButtonElement>('#' + id)
const pieces: Record<PieceSymbol, IconNode> = {
  p: ChessPawn,
  n: ChessKnight,
  b: ChessBishop,
  r: ChessRook,
  q: ChessQueen,
  k: ChessKing,
}
const icons: Record<string, IconNode> = {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ChartNoAxesColumnIncreasing,
  Camera,
  Volume2,
  Settings,
  ChessPawn,
  History,
  Undo2,
  Lightbulb,
  Maximize,
  RotateCcw,
  X,
}

function icon(name: IconNode) {
  const el = createElement(name)
  el.setAttribute('aria-hidden', 'true')
  return el
}
document
  .querySelectorAll<HTMLElement>('[data-icon]')
  .forEach((el) => el.replaceWith(icon(icons[el.dataset.icon!])))

let saved = null
try {
  saved = localStorage.getItem(storageKey)
} catch {
  /* Private browsing */
}
const match = Match.restore(saved)
const options = match.options
const board = new Board($('#board'), match)
const opponent = new Opponent()
const game = $('#game')
const dialog = $<HTMLDialogElement>('dialog')
const content = $('#dialog-content')
let fallback = false
function useCanvas() {
  if (fallback) return
  fallback = true
  void engine.then((api) => api?.dispose())
  void switchScene(active)
}
const engine = import('./webgl/render.ts')
  .then((module) => module.createRenderer(game, match, useCanvas))
  .catch((error) => {
    console.warn(error)
    return undefined
  })
let hintActive = false
let noticeTimeout = 0

function notify(text: string) {
  const notice = $('#toast')
  window.clearTimeout(noticeTimeout)
  notice.textContent = text
  notice.hidden = false
  noticeTimeout = window.setTimeout(() => (notice.hidden = true), 2500)
}

function save() {
  try {
    localStorage.setItem(storageKey, match.serialize())
  } catch {
    notify('Browser storage unavailable. This game will last until you reload.')
  }
}

function modal(title: string, html: string, kind: string) {
  dialog.dataset.kind = kind
  $('#dialog-title').textContent = title
  content.innerHTML = html
  if (!dialog.open) dialog.showModal()
}
button('close').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close()
  }
}

function updateStatus() {
  const thinking = match.chess.turn() === 'b'
  const result = match.outcome
  const check = match.chess.isCheck()
  const label = result?.title ?? (thinking ? 'Thinking…' : check ? 'Check · Your turn' : 'Your turn')
  $('#turn').textContent = label
  $('.turn').classList.toggle('thinking', thinking && !result)
  game.style.setProperty(
    '--turn',
    check && !thinking ? '#ff695c' : thinking ? 'var(--pink)' : 'var(--cyan)',
  )
  button('undo').disabled = !match.last
  button('hint').disabled = thinking || !!result
  $('#level').textContent = 'Level ' + options.level
  button('computer').ariaLabel = 'Computer difficulty, Level ' + options.level
  for (const side of ['w', 'b'] as Color[]) {
    const taken = $('#taken-by-' + side)
    taken.replaceChildren()
    for (const move of match.moves) {
      if (move.color === side && move.captured) {
        taken.append(icon(pieces[move.captured]))
      }
    }
    taken.ariaLabel = taken.childElementCount + ' pieces captured'
  }
  if (dialog.open && dialog.dataset.kind === 'history') renderHistory()
}

function endGame() {
  const outcome = match.outcome
  if (!outcome) return
  modal(
    outcome.title,
    `<p>${outcome.reason} after ${Math.ceil(match.moves.length / 2)} moves.</p>
    <div class="dialog-actions"><button id="review">View board</button>
    <button class="primary" id="again">Play again</button></div>`,
    'result',
  )
  button('review').onclick = () => dialog.close()
  button('again').onclick = restart
}

function stopHint() {
  if (!hintActive) return
  opponent.cancel()
  hintActive = false
  button('hint').ariaPressed = 'false'
  button('hint').ariaBusy = 'false'
}

function update(move?: Move) {
  save()
  board.refresh(move)
  updateStatus()
  if (match.outcome) endGame()
  else if (match.chess.turn() === 'b') reply()
}

function play(move: Move) {
  stopHint()
  if (options.sound) knock(!!move.captured)
  update(match.play(move.lan))
}

function reply() {
  opponent.search(match, false, (move, offline) => {
    if (offline) notify('Engine offline. Using a basic opponent.')
    play(move)
  })
}

board.onSelect = stopHint
board.onMove = (moves) => {
  if (moves.length === 1) {
    play(moves[0])
    return
  }
  modal('Promote pawn', '<div class="promote"></div>', 'promotion')
  for (const move of moves) {
    const choice = document.createElement('button')
    const type = move.promotion!
    choice.append(icon(pieces[type]), pieceNames[type])
    choice.onclick = () => {
      dialog.close()
      play(move)
    }
    $('.promote').append(choice)
  }
}

button('hint').onclick = () => {
  if (hintActive) {
    stopHint()
    board.clear()
    return
  }
  board.clear()
  hintActive = true
  button('hint').ariaPressed = 'true'
  button('hint').ariaBusy = 'true'
  opponent.search(match, true, (move, offline) => {
    button('hint').ariaBusy = 'false'
    board.suggest(move)
    notify(
      `${offline ? 'Basic hint' : 'Hint'} · ${move.from} → ${move.to}${move.promotion ? ' = ' + move.promotion.toUpperCase() : ''}`,
    )
  })
}

button('undo').onclick = () => {
  stopHint()
  opponent.cancel()
  match.takeBack()
  update()
}

function restart() {
  dialog.close()
  stopHint()
  opponent.cancel()
  match.restart()
  update()
  notify('New game started')
}
button('reset').onclick = () => {
  modal(
    'Are you sure?',
    `<p>This clears the current game and its move history. Your environment and difficulty will stay the same.</p>
    <div class="dialog-actions"><button id="cancel">Cancel</button>
    <button class="primary" id="confirm">Reset game</button></div>`,
    'reset',
  )
  button('cancel').onclick = () => dialog.close()
  button('confirm').onclick = restart
}

function renderHistory() {
  if (!match.last) {
    modal('Move history', '<p>Play a move to start your history.</p>', 'history')
    return
  }
  let rows = '<div><span>#</span><span>White</span><span>Black</span></div>'
  for (let i = 0; i < match.moves.length; i += 2) {
    rows += `<div><span>${i / 2 + 1}.</span><span>${match.moves[i].san}</span><span>${match.moves[i + 1]?.san ?? '…'}</span></div>`
  }
  modal(
    'Move history',
    `<section class="movelist">${rows}</section>
    <div class="dialog-actions"><button id="download">Download PGN</button></div>`,
    'history',
  )
  $('.movelist').scrollTop = $('.movelist').scrollHeight
  button('download').onclick = () => {
    const link = document.createElement('a')
    const result = match.outcome
      ? match.chess.isCheckmate()
        ? match.chess.turn() === 'b'
          ? '1-0'
          : '0-1'
        : '1/2-1/2'
      : '*'
    match.chess.setHeader('Result', result)
    match.chess.setHeader('White', 'You')
    match.chess.setHeader('Black', 'Computer')
    const url = URL.createObjectURL(new Blob([match.chess.pgn()], { type: 'application/x-chess-pgn' }))
    link.download = 'chess.pgn'
    link.href = url
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 5000)
  }
}
button('moves').onclick = renderHistory

button('computer').onclick = () => {
  modal(
    'Difficulty',
    `<p>Level ${options.level} · ${levels[options.level - 1].name}</p><div class="choices"></div>`,
    'difficulty',
  )
  levels.forEach(({ name }, index) => {
    const level = index + 1
    const choice = document.createElement('button')
    choice.textContent = String(level)
    choice.title = name
    choice.ariaLabel = `Level ${level} · ${name}`
    choice.ariaPressed = String(level === options.level)
    choice.onmouseenter = choice.onfocus = () => {
      $('#dialog-content p').textContent = `Level ${level} · ${name}`
    }
    choice.onclick = () => {
      dialog.close()
      if (options.level === level) return
      options.level = level
      save()
      updateStatus()
      if (!match.outcome && match.chess.turn() === 'b') reply()
    }
    $('.choices').append(choice)
  })
}

function utility(id: string, label: string, image: IconNode) {
  const el = button(id)
  el.title = label
  el.ariaLabel = label
  el.replaceChildren(icon(image))
}
function updateSound() {
  utility('sound', options.sound ? 'Mute sound' : 'Enable sound', options.sound ? Volume2 : VolumeX)
}
button('sound').onclick = () => {
  options.sound = !options.sound
  if (options.sound) {
    enableSound()
    knock()
  }
  updateSound()
  save()
}
for (const event of ['pointerdown', 'keydown']) {
  window.addEventListener(event, () => {
    if (options.sound) enableSound()
  })
}
document.addEventListener('fullscreenchange', () => {
  const full = !!document.fullscreenElement
  utility('screen', full ? 'Exit full screen' : 'Full screen', full ? Minimize : Maximize)
})
button('screen').hidden = !document.fullscreenEnabled
button('screen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    notify('Full screen is unavailable in this browser.')
  }
}

button('settings').onclick = () => {
  modal('Settings', '', 'settings')
  const choices = [
    ['coordinates', 'Board coordinates'],
    ['targets', 'Show legal moves'],
    ['motion', 'Move animation'],
    ['overhead', 'Straight-on board'],
    ['sound', 'Sound effects'],
  ] as const
  for (const [key, label] of choices) {
    const control = document.createElement('button')
    control.className = 'setting'
    control.role = 'switch'
    control.ariaChecked = String(options[key])
    control.textContent = label
    control.onclick = () => {
      options[key] = !options[key]
      control.ariaChecked = String(options[key])
      if (key === 'sound') {
        if (options.sound) enableSound()
        updateSound()
      }
      board.repaint()
      save()
    }
    content.append(control)
  }
  if (game.dataset.renderer === 'webgl') {
    const graphics = document.createElement('label')
    graphics.className = 'quality'
    const select = document.createElement('select')
    select.ariaLabel = 'Render quality'
    for (const [index, label] of qualityLabels.entries()) select.add(new Option(label, String(index)))
    select.value = String(options.quality)
    const size = document.createElement('small')
    function dimensions() {
      const canvas = $<HTMLCanvasElement>('#viewport')
      size.textContent = canvas.width + ' × ' + canvas.height
    }
    dimensions()
    select.onchange = () => {
      options.quality = Number(select.value)
      board.repaint()
      dimensions()
      save()
    }
    graphics.append('Render quality', size, select)
    content.append(graphics)
  }
}

const gallery = $('#scenes')
const world = $('#world')
let active = scenes.findIndex((s) => s.id === options.scene)
const thumbnails = scenes.map((scene, index) => {
  const tile = document.createElement('button')
  tile.title = scene.name
  tile.ariaLabel = scene.name
  const image = new Image()
  image.alt = ''
  image.src = import.meta.env.BASE_URL + 'thumbs/' + scene.id + '.webp'
  image.draggable = false
  tile.append(image)
  tile.onclick = () => void switchScene(index)
  gallery.append(tile)
  return tile
})

let request = 0
async function switchScene(index: number) {
  const ticket = ++request
  active = (index + scenes.length) % scenes.length
  const scene = scenes[active]
  try {
    const api = fallback ? undefined : await engine
    await api?.prepare(scene)
    const art = api ? undefined : await loadArt(scene)
    // Group board, background, and materials into one atomic change. Never
    // paint a late response after a player has selected a different scene.
    if (ticket !== request) return
    options.scene = scene.id
    game.dataset.scene = scene.id
    game.style.setProperty('--player-light', scene.colors[0])
    game.style.setProperty('--opponent-light', scene.colors[1])
    $('#scene-name').textContent = scene.name
    $('#orbit-name').textContent = scene.name
    thumbnails.forEach((tile, i) => (tile.ariaPressed = String(i === active)))
    const tile = thumbnails[active]
    gallery.scrollTo({
      left: tile.offsetLeft - (gallery.clientWidth - tile.clientWidth) / 2,
      behavior:
        options.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant',
    })
    if (api) {
      game.dataset.renderer = 'webgl'
      board.paint3D(api)
      button('camera').hidden = false
    } else if (art) {
      game.dataset.renderer = 'canvas'
      if (world.children.length > 1) world.firstChild?.remove()
      world.append(art.background)
      board.paint(art)
    }
    $('#board').ariaBusy = 'false'
    $('#loading').hidden = true
    save()
  } catch (error) {
    if (ticket !== request) return
    if (!fallback) {
      console.warn(error)
      useCanvas()
      return
    }
    console.error(error)
    notify('Unable to load this environment. Choose another or try again.')
  }
}

button('orbit-prev').onclick = button('prev').onclick = () => void switchScene(active - 1)
button('orbit-next').onclick = button('next').onclick = () => void switchScene(active + 1)
void switchScene(active)
void document.fonts.ready.then(() => {
  board.repaint()
})
updateSound()
updateStatus()
if (match.chess.turn() === 'b' && !match.outcome) reply()
