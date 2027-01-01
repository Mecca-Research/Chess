// A short filtered impulse for the sound of a piece meeting the board.
let context: AudioContext | undefined

export function enableSound() {
  if (!window.AudioContext) return
  context ??= new AudioContext()
  if (context.state === 'suspended') void context.resume()
}

export function knock(capture = false) {
  const ctx = context
  if (ctx?.state !== 'running') return
  const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.14), ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) {
    const t = i / ctx.sampleRate
    const edge = Math.random() - 0.5
    const body = Math.sin((capture ? 1030 : 1630) * t)
    samples[i] = (0.62 * edge + 0.38 * body) * Math.exp(-t * 46)
  }
  const strike = ctx.createBufferSource()
  strike.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.frequency.value = capture ? 2250 : 1550
  filter.Q.value = 3
  strike.connect(filter).connect(ctx.destination)
  strike.start()
}
