import { useState } from 'react'
import QuizShell from '../../components/QuizShell'
const data = [[1,'🍓'],[2,'🍎'],[3,'⭐'],[4,'🦋'],[5,'🍊'],[6,'🐠'],[7,'🌼'],[8,'🍇'],[9,'❤️'],[10,'🐥']] as const
const shuffle = <T,>(a: readonly T[]) => [...a].sort(()=>Math.random()-.5)
function build(){return shuffle(data).slice(0,5).map(item=>({item,options:shuffle([item,...shuffle(data.filter(x=>x!==item)).slice(0,3)]).map(x=>({id:String(x[0]),label:String(x[0]),visual:<span className="option-emoji">{x[0]}️⃣</span>}))}))}
export default function CountingGame(){
 const [qs,setQs]=useState(build);const [i,setI]=useState(0);const [score,setScore]=useState(0);const [selected,setSelected]=useState<string|null>(null);const done=i>=qs.length;const q=qs[i]
 const restart=()=>{setQs(build());setI(0);setScore(0);setSelected(null)}
 if(done)return <QuizShell index={i} total={5} score={score} question="" visual={null} options={[]} selected={null} correctId="" onAnswer={()=>{}} onNext={()=>{}} finished onRestart={restart}/>
 return <QuizShell index={i} total={5} score={score} question="Ada berapa banyak benda ini?" visual={<div className="count-objects">{Array.from({length:q.item[0]},(_,n)=><span key={n}>{q.item[1]}</span>)}</div>} options={q.options} selected={selected} correctId={String(q.item[0])} onAnswer={id=>{setSelected(id);if(id===String(q.item[0]))setScore(s=>s+1)}} onNext={()=>{setI(x=>x+1);setSelected(null)}} finished={false} onRetry={()=>setSelected(null)} onRestart={restart}/>
}