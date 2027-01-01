export const qualityLabels = ['Performance', 'Auto', 'Ultra'] as const

// Keep HDR colour, depth, the reflection and the environment buffers under
// separate budgets. CSS pixel sizes and pointer coordinates never change.
export function resolution(
  width: number,
  height: number,
  dpr: number,
  quality: number,
  { software, mobile, limit }: { software: boolean; mobile: boolean; limit: number },
) {
  const low = quality === 0
  const high = quality === 2
  const automatic = software ? 1_650_000 : mobile ? 2_450_000 : 6_400_000
  const ultra = mobile ? 4_000_000 : 8_294_400
  const budget = low ? 1_050_000 : high ? ultra : automatic
  const target = low ? 1 : high ? Math.max(2, dpr) : software ? dpr : Math.max(1.4, Math.min(dpr, 2.75))
  const scale = Math.min(target, Math.sqrt(budget / (width * height)), limit / Math.max(width, height))
  return {
    x: Math.max(1, Math.floor(width * scale)),
    y: Math.max(1, Math.floor(height * scale)),
    scenery: low ? 0.5 : high ? 1 : software ? 0.56 : mobile ? 0.62 : 0.8,
    reflection: low ? 0.44 : high ? 1 : software ? 0.49 : mobile ? 0.65 : 0.82,
  }
}
