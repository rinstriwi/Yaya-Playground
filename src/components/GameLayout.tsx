import { ArrowLeft, House } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import SpeakButton from './SpeakButton'

type Props = { title: string; subtitle: string; emoji: string; children: ReactNode }
export default function GameLayout({ title, subtitle, emoji, children }: Props) {
  return (
    <main className="min-h-screen px-4 py-5 md:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="game-header mb-6 flex items-center justify-between gap-3">
          <Link to="/" className="soft-button"><ArrowLeft size={18} /><span className="hidden sm:inline">Kembali</span><House size={17} /></Link>
          <div className="text-right">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-pink-500">Yaya's Playground</p>
            <p className="text-sm font-bold text-slate-500">Tempat bermain dan belajar</p>
          </div>
        </header>
        <section className="mb-6 text-center">
          <div className="mb-2 text-5xl">{emoji}</div>
          <h1 className="text-3xl font-black text-slate-800 md:text-4xl">{title}</h1>
          <p className="mt-2 font-bold text-slate-500">{subtitle}</p>
          <div className="mt-3 flex justify-center"><SpeakButton text={`${title}. ${subtitle}`} label="Dengarkan" /></div>
        </section>
        {children}
      </div>
    </main>
  )
}
