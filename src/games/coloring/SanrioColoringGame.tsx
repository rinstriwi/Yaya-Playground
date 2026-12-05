import { useState, type CSSProperties } from 'react'
import FloodFillCanvas from './FloodFillCanvas'

const characters = [
  ['Kuromi', 'kuromi'], ['My Melody', 'my-melody'], ['Hello Kitty', 'hello-kitty'], ['Cinnamoroll', 'cinnamoroll'],
  ['Pompompurin', 'pompompurin'], ['Pochacco', 'pochacco'], ['Badtz-Maru', 'badtz-maru'], ['Keroppi', 'keroppi'],
  ['Gudetama', 'gudetama'], ['Little Twin Stars', 'little-twin-stars'], ['Hangyodon', 'hangyodon'], ['Tuxedosam', 'tuxedosam'],
] as const
type PaletteColor = { name: string; value: string; glitter?: boolean }
const palette: PaletteColor[] = [
  { name: 'Pink', value: '#F58BB8' }, { name: 'Ungu', value: '#A78BFA' }, { name: 'Biru', value: '#69B9F5' },
  { name: 'Hijau', value: '#79C995' }, { name: 'Kuning', value: '#FFD45C' }, { name: 'Oranye', value: '#FF9C62' },
  { name: 'Merah', value: '#E86C78' }, { name: 'Cokelat', value: '#8B6B55' }, { name: 'Putih', value: '#FFFFFF' }, { name: 'Hitam', value: '#222222' },
  { name: 'Glitter Pink', value: '#F58BB8', glitter: true }, { name: 'Glitter Ungu', value: '#A78BFA', glitter: true }, { name: 'Glitter Biru', value: '#69B9F5', glitter: true },
] 

export default function SanrioColoringGame() {
  const [selected, setSelected] = useState('kuromi')
  const [color, setColor] = useState<PaletteColor>(palette[0])
  const label = characters.find(([, id]) => id === selected)?.[0] ?? 'Sanrio'
  return <section className="mx-auto max-w-4xl rounded-3xl bg-pink-50 p-4">
    <h2 className="mb-3 text-2xl font-bold text-purple-700">Sanrio Coloring Corner</h2>
    <div className="mb-4 flex flex-wrap gap-2">{characters.map(([name, id]) => <button key={id} type="button" onClick={() => setSelected(id)} className={`rounded-full px-3 py-2 text-sm font-semibold ${selected === id ? 'bg-purple-500 text-white' : 'bg-white text-purple-700'}`}>{name}</button>)}</div>
    <FloodFillCanvas key={selected} imageSrc={`/images/sanrio/${selected}.png`} color={color.value} glitter={color.glitter} imageLabel={label}/>
    <div className="mt-4 flex flex-wrap justify-center gap-3">{palette.map(swatch => <button key={swatch.name} type="button" aria-label={`Pilih warna ${swatch.name}`} onClick={() => setColor(swatch)} className={`color-swatch h-10 w-10 rounded-full border-2 ${color === swatch ? 'border-purple-700 ring-2 ring-purple-300' : 'border-white'} ${swatch.glitter ? 'glitter-swatch' : ''}`} style={{ '--swatch-color': swatch.value, backgroundColor: swatch.value } as CSSProperties}><span className="sr-only">{swatch.name}</span></button>)}</div>
    <p className="mt-3 text-center text-xs text-purple-700">Pilih warna, lalu sentuh bagian gambar yang ingin diwarnai.</p>
  </section>
}
