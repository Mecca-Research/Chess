export type Scene = {
  id: string
  name: string
  pieces: [string, string]
  // Human and opponent illumination, then the light and dark squares.
  colors: [string, string]
  tiles: [string, string]
  textures?: [string, string]
  grain?: number
  glow?: boolean
  trim?: string
}

export const scenes: Scene[] = [
  {
    id: 'city',
    name: 'Cyberpunk City',
    pieces: ['cyan', 'pink'],
    colors: ['#24edff', '#ff2687'],
    tiles: ['#344a72', '#0a1129'],
    glow: true,
  },
  {
    id: 'marble',
    name: 'Crystal Marble',
    pieces: ['amber', 'sapphire'],
    colors: ['#ffbd58', '#559eff'],
    tiles: ['#ddd4bf', '#292735'],
    textures: ['calacatta', 'nero'],
    grain: 0.84,
    trim: '#ffc473',
  },
  {
    id: 'glow',
    name: 'Neon Void',
    pieces: ['jade', 'ruby'],
    colors: ['#11ffbd', '#ff2945'],
    tiles: ['#203538', '#02070b'],
    glow: true,
  },
  {
    id: 'ice',
    name: 'Frozen Kingdom',
    pieces: ['glacier', 'cobalt'],
    colors: ['#9ff8ff', '#5c8fff'],
    tiles: ['#8cc8ee', '#103e70'],
    textures: ['frost', 'frost'],
    grain: 0.52,
    trim: '#a6efff',
  },
  {
    id: 'alps',
    name: 'Mountain Pass',
    pieces: ['porcelain', 'slate'],
    colors: ['#ffe8be', '#93beee'],
    tiles: ['#ad9482', '#34313a'],
    textures: ['calacatta', 'nero'],
    grain: 0.26,
    trim: '#d7b485',
  },
  {
    id: 'sky',
    name: 'Celestial Sky',
    pieces: ['ivory', 'cobalt'],
    colors: ['#ffce9d', '#6f96ff'],
    tiles: ['#edd2b8', '#465c90'],
    trim: '#ffdeaf',
  },
  {
    id: 'noir',
    name: 'Crystal Noir',
    pieces: ['clear', 'onyx'],
    colors: ['#ffffff', '#999999'],
    tiles: ['#bfbfbf', '#1a1a1a'],
    trim: '#bbbbbb',
  },
  {
    id: 'royal',
    name: 'Regal Fantasy',
    pieces: ['gold', 'violet'],
    colors: ['#ffce74', '#d683ff'],
    tiles: ['#c4a16c', '#381956'],
    textures: ['calacatta', 'nero'],
    grain: 0.32,
    trim: '#ffce6c',
  },
  {
    id: 'space',
    name: 'Cosmic Walnut',
    pieces: ['ivory', 'ebony'],
    colors: ['#ffdea9', '#b195fc'],
    tiles: ['#e5b27a', '#60301f'],
    textures: ['walnut', 'walnut'],
    grain: 0.82,
    trim: '#e8ab66',
  },
]

export const pieceIndex = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 }
export const pieceNames = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
export function imageUrl(section: 'pieces' | 'scenes' | 'materials', name: string) {
  return `${import.meta.env.BASE_URL}${section}/${name}.webp`
}
