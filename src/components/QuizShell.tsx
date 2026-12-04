import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import SpeakButton from './SpeakButton'
import { speakIndonesian } from './speech'

type Props = {
  index: number; total: number; score: number; question: string; visual: ReactNode
  options: { id: string; label: string; visual?: ReactNode }[]
  selected: string | null; correctId: string; onAnswer: (id: string) => void
  onNext: () => void; finished: boolean; onRestart: () => void
  feedback?: string; onRetry?: () => void
  hideOptions?: boolean
}
export default function QuizShell(p: Props) {
  const [spokenFeedback, setSpokenFeedback] = useState('')
  useEffect(() => {
    if (!p.finished && p.question) {
      const timer = window.setTimeout(() => speakIndonesian(p.question), 350)
      return () => window.clearTimeout(timer)
    }
  }, [p.question, p.finished])
  useEffect(() => {
    if (!p.selected || p.finished) { setSpokenFeedback(''); return }
    const correct = p.selected === p.correctId
    const messages = correct
      ? ['Yay, kamu benar!', 'Yes, Yaya hebat!', 'Good job, Yaya!', 'Pintar sekali! Kamu berhasil!']
      : ['Yah, belum tepat. Tidak apa-apa, Yaya.', 'Tidak apa-apa, Sayang. Coba lagi, ya!', 'Hampir benar! Yuk, coba sekali lagi.', 'Semangat, Yaya! Kamu pasti bisa!']
    const message = p.feedback ?? messages[Math.floor(Math.random() * messages.length)]
    setSpokenFeedback(message)
    const timer = window.setTimeout(() => speakIndonesian(message), 120)
    return () => window.clearTimeout(timer)
  }, [p.selected, p.correctId, p.finished, p.feedback])
  useEffect(() => {
    if (!p.finished || p.score !== p.total) return
    const message = 'Good Job! Kamu hebat sekali!'
    const timer = window.setTimeout(() => speakIndonesian(message), 300)
    return () => window.clearTimeout(timer)
  }, [p.finished, p.score, p.total])
  if (p.finished) return (
    <div className="game-panel mx-auto max-w-2xl p-7 text-center md:p-10">
      <div className="mb-3 text-6xl">🏆</div><h2 className="text-3xl font-black text-slate-800">{p.score === p.total ? 'Good Job! Kamu hebat sekali!' : 'Hebat sekali!'}</h2>
      <p className="mt-2 text-lg font-bold text-slate-500">Yaya mendapat {p.score} dari {p.total} bintang!</p>
      <div className="my-6 text-5xl">{'⭐'.repeat(Math.max(1, p.score))}</div>
      <button className="primary-button mx-auto" onClick={p.onRestart}><RotateCcw size={18}/> Main lagi</button>
    </div>
  )
  return (
    <div className="game-panel mx-auto max-w-3xl p-5 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="rounded-full bg-purple-50 px-4 py-2 text-sm font-extrabold text-purple-600">Pertanyaan {p.index + 1} dari {p.total}</span>
        <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-extrabold text-amber-600">⭐ {p.score}</span>
      </div>
      <div className="progress-track mb-7"><div className="progress-fill" style={{ width: `${(p.index / p.total) * 100}%` }}/></div>
      <div className="mb-5 flex flex-col items-center gap-3"><h2 className="text-center text-2xl font-black text-slate-800 md:text-3xl">{p.question}</h2><SpeakButton text={p.question} label="Dengarkan pertanyaan" /></div>
      <div className="visual-stage mb-7">{p.visual}</div>
      {!p.hideOptions && <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {p.options.map(o => {
          const state = p.selected ? (o.id === p.selected ? (o.id === p.correctId ? 'correct' : 'wrong') : p.selected === p.correctId ? 'muted' : '') : ''
          return <button key={o.id} disabled={p.selected === p.correctId} onClick={() => p.onAnswer(o.id)} className={`answer-card ${state}`}>
            {o.visual && <span className="answer-visual">{o.visual}</span>}
            <span className="font-extrabold">{o.label}</span>
          </button>
        })}
      </div>}
      <div className="mt-5 flex min-h-14 items-center justify-between gap-3">
        <p aria-live="polite" className={`font-extrabold ${p.selected ? (p.selected === p.correctId ? 'text-emerald-600' : 'text-orange-500') : 'text-slate-400'}`}>{spokenFeedback || (p.selected ? (p.selected === p.correctId ? 'Yay, kamu benar! 🎉' : 'Tidak apa-apa, coba lagi ya! 💗') : 'Pilih jawaban yang benar ya!')}</p>
        {p.selected === p.correctId && <button className="primary-button" onClick={p.onNext}>Lanjut <span>→</span></button>}
      </div>
    </div>
  )
}
