import { useState } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import SpeakButton from '../../components/SpeakButton'
import { speakIndonesian } from '../../components/speech'
import FloodFillCanvas from './FloodFillCanvas'
import { coloringAnimals } from './animals'
import { coloringFruits } from './fruits'

const palette = [['Merah', '#F04455'], ['Kuning', '#FFD447'], ['Biru', '#4399E8'], ['Hijau', '#4DBB78'], ['Oranye', '#FF963D'], ['Ungu', '#A77BE8'], ['Pink', '#F49AC2'], ['Cokelat', '#A66A45'], ['Hitam', '#46505C'], ['Putih', '#FFFFFF']] as const
const feedback = ['Kamu hebat sekali!', 'Wah, kerennya!', 'Bagus sekali, Yaya!', 'Hasilnya cantik sekali!']

export default function ColoringPainter() {
  const navigate = useNavigate()
  const { category, itemId } = useParams()
  const items = category === 'fruits' ? coloringFruits : coloringAnimals
  const item = items.find(entry => entry.id === itemId) ?? items[0]
  const [color, setColor] = useState<string>(palette[0][1])
  const [done, setDone] = useState(false)
  const [completedMessage, setCompletedMessage] = useState(feedback[0])
  const [resetKey, setResetKey] = useState(0)
  const finish = () => { const message = feedback[Math.floor(Math.random() * feedback.length)]; setCompletedMessage(message); setDone(true); speakIndonesian(message) }
  if (done) return <div className="game-panel mx-auto max-w-xl p-7 text-center md:p-10"><div className="mb-3 text-6xl">🎉</div><h2 className="text-3xl font-black text-slate-800">{completedMessage}</h2><p className="mt-2 font-bold text-slate-500">Gambar {item.name} buatan Yaya keren sekali!</p><div className="my-6 rounded-3xl bg-pink-50 p-3"><img src={item.image} alt={item.name} className="mx-auto max-h-56 w-full object-contain"/></div><div className="flex flex-wrap justify-center gap-2"><button className="soft-button" onClick={() => { setDone(false); setResetKey(key => key + 1) }}><RotateCcw size={16}/> Warnai lagi</button><button className="primary-button" onClick={() => navigate('/games/coloring')}><ArrowLeft size={17}/> Pilih gambar lain</button></div><div className="mt-4 flex justify-center"><SpeakButton text={completedMessage} label="Dengarkan pujian"/></div></div>
  return <div className="game-panel mx-auto max-w-3xl p-5 md:p-8"><div className="mb-4 flex items-center justify-between gap-3"><button className="soft-button" onClick={() => navigate('/games/coloring')}><ArrowLeft size={17}/> Pilih gambar lain</button><div className="text-right"><p className="text-xs font-black uppercase tracking-wider text-pink-500">Sedang mewarnai</p><p className="font-black text-slate-700">{item.name}</p></div></div><div className="coloring-paint-layout"><FloodFillCanvas key={`${item.id}-${resetKey}`} imageSrc={item.image} color={color} imageLabel={item.name} onComplete={finish}/><aside className="coloring-controls"><h2 className="mb-3 text-lg font-black text-slate-700">Pilih warna</h2><div className="color-palette">{palette.map(([name, hex]) => <button key={name} className={`palette-color ${color === hex ? 'selected' : ''}`} style={{ backgroundColor: hex }} onClick={() => setColor(hex)} aria-label={`Pilih warna ${name}`}><span>{color === hex ? '✓' : ''}</span><small>{name}</small></button>)}</div><div className="mt-5 flex justify-center"><SpeakButton text={`Pilih warna, lalu sentuh bagian gambar ${item.name}. Kalau sudah selesai, tekan tombol selesai mewarnai.`} label="Dengarkan petunjuk"/></div></aside></div></div>
}
