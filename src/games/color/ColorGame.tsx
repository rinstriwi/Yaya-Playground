import { useMemo, useState } from 'react'
import QuizShell from '../../components/QuizShell'
import { objects, palette } from './colorData'

type Question = { answer: string; color: string; object: string; options: { id: string; label: string; color: string; object: string }[] }
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - .5)
function makeQuestions(): Question[] {
  return shuffle([...palette]).slice(0, 10).map(([label, color]) => ({
    answer: label, color, object: objects[Math.floor(Math.random() * objects.length)],
    options: shuffle([[label, color], ...shuffle(palette.filter(x => x[0] !== label)).slice(0, 3)] as (readonly [string,string])[])
      .map(([name, hex]) => ({ id: name, label: name, color: hex, object: objects[Math.floor(Math.random() * objects.length)] })),
  }))
}
export default function ColorGame() {
  const [questions, setQuestions] = useState(() => makeQuestions())
  const [index, setIndex] = useState(0); const [score, setScore] = useState(0); const [selected, setSelected] = useState<string | null>(null)
  const q = questions[index]
  const finished = index >= questions.length
  const options = useMemo(() => q?.options.map(o => ({ id: o.id, label: o.label, visual: <span className="color-object" style={{ backgroundColor: o.color }}>{o.object}</span> })) ?? [], [q])
  const restart = () => { setQuestions(makeQuestions()); setIndex(0); setScore(0); setSelected(null) }
  if (finished) return <QuizShell index={index} total={6} score={score} question="" visual={null} options={[]} selected={null} correctId="" onAnswer={()=>{}} onNext={()=>{}} finished onRestart={restart}/>
  return <QuizShell index={index} total={6} score={score} question={`Benda ini berwarna ${q.answer.toLowerCase()}. Mana warna yang tepat?`} visual={<div className="color-target"><span className="color-object large" style={{ backgroundColor: q.color }}>{q.object}</span></div>} options={options} selected={selected} correctId={q.answer} onAnswer={id => { setSelected(id); if(id===q.answer) setScore(s=>s+1) }} onNext={()=>{setIndex(i=>i+1);setSelected(null)}} finished={false} onRetry={()=>setSelected(null)} onRestart={restart}/>
}
