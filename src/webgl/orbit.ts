import { MathUtils, Vector2 } from 'three'
import type { Match } from '../game.ts'
import { center, type View } from './view.ts'

export function orbit(
  canvas: HTMLCanvasElement,
  view: View,
  refresh: () => void,
  match: Match,
  software: boolean,
) {
  const game = document.querySelector<HTMLElement>('#game')!
  const controls = document.querySelector<HTMLElement>('#orbit')!
  const enter = document.querySelector<HTMLButtonElement>('#camera')!
  const end = document.querySelector<HTMLButtonElement>('#play')!
  const pointers = new Map<number, Vector2>()
  const shots = controls.querySelectorAll<HTMLButtonElement>('[data-shot]')
  let transition = 0
  function activate(active: boolean) {
    cancelAnimationFrame(transition)
    pointers.clear()
    view.explore = active
    game.classList.toggle('exploring', active)
    controls.hidden = !active
    if (active) {
      shots[0].click()
      end.focus()
    } else {
      document.getElementById('board')!.dispatchEvent(new Event('restore-view'))
      refresh()
      enter.focus()
    }
  }
  enter.onclick = () => activate(true)
  end.onclick = () => activate(false)
  for (const shot of shots)
    shot.onclick = () => {
      cancelAnimationFrame(transition)
      const prev = { aim: view.aim.clone(), range: view.range, turn: view.turn, tilt: view.tilt }
      const name = shot.dataset.shot
      for (const b of shots) b.ariaPressed = String(b === shot)
      const scale = Math.max(1, Math.min(1.42, view.bounds.height / view.bounds.width))
      if (name === 'king') {
        const king = center(match.chess.findPiece({ type: 'k', color: 'w' })[0])
        view.aim.set(king.x - 0.28, 0.71, king.z - 0.03)
        view.turn = 23
        view.tilt = 9
        view.range = 4.15 * scale
      } else if (name === 'table') {
        view.aim.set(0, -0.1, 0)
        view.turn = -31
        view.tilt = 26
        view.range = 14.4 * scale
      } else {
        view.aim.set(0, 0.55, 0)
        view.turn = -86
        view.tilt = 5
        view.range = 9.3 * scale
      }
      if (
        software ||
        !match.options.motion ||
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        controls.hidden ||
        !controls.contains(document.activeElement)
      ) {
        refresh()
        return
      }
      const next = { aim: view.aim.clone(), range: view.range, turn: view.turn, tilt: view.tilt }
      const delta = MathUtils.euclideanModulo(next.turn - prev.turn + 180, 360) - 180
      const start = performance.now()
      function step(t: number) {
        const p = MathUtils.smoothstep(t - start, 0, 520)
        view.range = MathUtils.lerp(prev.range, next.range, p)
        view.tilt = MathUtils.lerp(prev.tilt, next.tilt, p)
        view.turn = prev.turn + delta * p
        view.aim.lerpVectors(prev.aim, next.aim, p)
        refresh()
        if (p < 1) transition = requestAnimationFrame(step)
      }
      step(start)
    }
  function zoom(f: number) {
    cancelAnimationFrame(transition)
    view.range = MathUtils.clamp(view.range * f, 2.65, 18)
    refresh()
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(e.deltaY * 0.001))
  }
  canvas.onpointerdown = (e) => {
    cancelAnimationFrame(transition)
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, new Vector2(e.clientX, e.clientY))
  }
  canvas.onpointermove = (e) => {
    const prev = pointers.get(e.pointerId)
    if (!prev) return
    const next = new Vector2(e.clientX, e.clientY)
    pointers.set(e.pointerId, next)
    if (pointers.size > 1) {
      const other = [...pointers.values()].find((v) => v !== next)!
      zoom(prev.distanceTo(other) / Math.max(1, next.distanceTo(other)))
    } else {
      view.turn -= (next.x - prev.x) * 0.28
      view.tilt = MathUtils.clamp(view.tilt + (next.y - prev.y) * 0.24, 1, 85)
      refresh()
    }
  }
  canvas.onlostpointercapture = (e) => pointers.delete(e.pointerId)
  function keydown(e: KeyboardEvent) {
    if (!view.explore) return
    if (e.key === 'Escape') activate(false)
    if (e.key === '+' || e.key === '=') zoom(0.85)
    if (e.key === '-') zoom(1.18)
    if (e.key.startsWith('Arrow')) {
      e.preventDefault()
      if (e.key === 'ArrowLeft') view.turn -= 5
      if (e.key === 'ArrowRight') view.turn += 5
      if (e.key === 'ArrowUp') view.tilt = Math.min(85, view.tilt + 4)
      if (e.key === 'ArrowDown') view.tilt = Math.max(1, view.tilt - 4)
      refresh()
    }
  }
  window.addEventListener('keydown', keydown)
  return () => {
    cancelAnimationFrame(transition)
    window.removeEventListener('keydown', keydown)
    game.classList.remove('exploring')
    controls.hidden = true
    enter.hidden = true
  }
}
