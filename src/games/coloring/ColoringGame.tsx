import { useState, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import SpeakButton from '../../components/SpeakButton'
import { coloringAnimals } from './animals'
import { coloringFruits } from './fruits'

type Category = 'animals' | 'fruits'

export default function ColoringGame() {
  const navigate = useNavigate()
  const [category, setCategory] = useState<Category>('animals')
  const items = category === 'animals' ? coloringAnimals : coloringFruits
  return <div className="game-panel mx-auto max-w-4xl p-5 md:p-8">
    <div className="mb-6 text-center"><h2 className="text-2xl font-black text-slate-800">Pilih gambar yang mau diwarnai!</h2><p className="mt-2 font-bold text-slate-500">Pilih satu gambar, lalu kita masuk ke halaman mewarnai ✨</p><div className="mt-3 flex justify-center"><SpeakButton text="Pilih gambar yang mau diwarnai. Sentuh salah satu gambar." label="Dengarkan cara bermain" /></div></div>
    <div className="mb-5 flex flex-wrap justify-center gap-2"><button className={`theme-choice ${category === 'animals' ? 'active' : ''}`} style={{ '--theme-accent': '#ed83b5' } as CSSProperties} onClick={() => setCategory('animals')}>Hewan</button><button className={`theme-choice ${category === 'fruits' ? 'active' : ''}`} style={{ '--theme-accent': '#ed83b5' } as CSSProperties} onClick={() => setCategory('fruits')}>Buah</button><button className="theme-choice" style={{ '--theme-accent': '#ed83b5' } as CSSProperties} onClick={() => navigate('/games/coloring/sanrio')}>Sanrio</button></div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">{items.map(item => <button key={item.id} type="button" onClick={() => navigate(`/games/coloring/paint/${category}/${item.id}`)} className="animal-choice-card group rounded-2xl border-2 border-pink-100 bg-white p-2 text-center shadow-sm transition hover:-translate-y-1 hover:border-pink-300 hover:shadow-md"><img src={item.image} alt={`Gambar mewarnai ${item.name}`} className="mx-auto aspect-square w-full rounded-xl object-contain" loading="lazy"/><span className="mt-1 block font-extrabold text-slate-700">{item.name}</span><span className="mt-1 inline-flex items-center gap-1 text-xs font-black text-pink-500 opacity-0 transition group-hover:opacity-100">Warnai <ArrowRight size={13}/></span></button>)}</div>
  </div>
}
