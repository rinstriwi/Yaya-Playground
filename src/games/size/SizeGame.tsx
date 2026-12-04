import { useState } from 'react'
import QuizShell from '../../components/QuizShell'

type Thing={id:string;label:string;emoji:string;size:number}
type Choice={id:string;label:string;emoji:string;size:number}
type Question={kind:'besar'|'kecil';thing:Thing;choices:Choice[];answer:string}
const sets:Thing[][]=[
 [{id:'ant',label:'Semut',emoji:'🐜',size:1},{id:'cat',label:'Kucing',emoji:'🐱',size:3},{id:'elephant',label:'Gajah',emoji:'🐘',size:4},{id:'rabbit',label:'Kelinci',emoji:'🐰',size:2}],
 [{id:'grape',label:'Anggur',emoji:'🍇',size:1},{id:'watermelon',label:'Semangka',emoji:'🍉',size:4},{id:'orange',label:'Jeruk',emoji:'🍊',size:2},{id:'apple',label:'Apel',emoji:'🍎',size:3}],
 [{id:'ladybug',label:'Kepik',emoji:'🐞',size:1},{id:'butterfly',label:'Kupu-kupu',emoji:'🦋',size:3},{id:'bird',label:'Burung',emoji:'🐦',size:2},{id:'whale',label:'Paus',emoji:'🐳',size:4}],
 [{id:'car',label:'Mobil',emoji:'🚗',size:2},{id:'bus',label:'Bus',emoji:'🚌',size:4},{id:'bike',label:'Sepeda',emoji:'🚲',size:3},{id:'skate',label:'Skateboard',emoji:'🛹',size:1}],
 [{id:'cup',label:'Gelas',emoji:'🥛',size:2},{id:'house',label:'Rumah',emoji:'🏠',size:4},{id:'ball',label:'Bola',emoji:'⚽',size:3},{id:'button',label:'Kancing',emoji:'🔘',size:1}],
]
const shuffle=<T,>(items:T[])=>[...items].sort(()=>Math.random()-.5)
function makeQuestions():Question[]{
 const items=shuffle(sets.flat()).slice(0,5)
 return items.map((thing,index)=>{
  const kind=index%2===0?'besar':'kecil'
  const choices:Choice[]=shuffle([
   {id:`${thing.id}-tiny`,label:'Kecil banget',emoji:thing.emoji,size:1},
   {id:`${thing.id}-small`,label:'Kecil',emoji:thing.emoji,size:2},
   {id:`${thing.id}-medium`,label:'Medium',emoji:thing.emoji,size:3},
   {id:`${thing.id}-huge`,label:'Besar banget',emoji:thing.emoji,size:5},
  ])
  return {kind,thing,choices,answer:`${thing.id}-${kind==='besar'?'huge':'tiny'}`}
 })
}
export default function SizeGame(){
 const [questions,setQuestions]=useState(() => makeQuestions());const [index,setIndex]=useState(0);const [score,setScore]=useState(0);const [selected,setSelected]=useState<string|null>(null);const done=index>=questions.length;const q=questions[index]
 const restart=()=>{setQuestions(makeQuestions());setIndex(0);setScore(0);setSelected(null)}
 if(done)return <QuizShell index={index} total={questions.length} score={score} question="" visual={null} options={[]} selected={null} correctId="" onAnswer={()=>{}} onNext={()=>{}} finished onRestart={restart}/>
 const prompt=q.kind==='besar'?'Mana yang paling BESAR?':'Mana yang paling KECIL?'
 const answer = (id: string) => { setSelected(id); if (id === q.answer) setScore(s => s + 1) }
 const sizeVisual = <div className="size-stage size-compare">{q.choices.map(choice => { const size = choice.size === 1 ? 24 : choice.size === 2 ? 48 : choice.size === 3 ? 76 : 112; const state = selected ? (choice.id === selected ? (choice.id === q.answer ? 'correct' : 'wrong') : selected === q.answer ? 'muted' : '') : ''; return <button key={choice.id} type="button" disabled={selected === q.answer} className={`size-choice ${state}`} onClick={() => answer(choice.id)} aria-label={`${choice.label}, ${q.thing.label}`}><span style={{ fontSize: `${size}px` }}>{choice.emoji}</span><small>{choice.label}</small></button> })}</div>
 return <QuizShell index={index} total={questions.length} score={score} question={`${prompt} ${q.thing.label} yang sama, ya!`} visual={sizeVisual} options={[]} hideOptions selected={selected} correctId={q.answer} onAnswer={answer} onNext={()=>{setIndex(i=>i+1);setSelected(null)}} finished={false} onRetry={()=>setSelected(null)} onRestart={restart} feedback={selected?(selected===q.answer?'Betul! Kamu hebat membandingkan ukuran! 🎉':'Yuk, lihat lagi: ada yang kecil banget, kecil, medium, dan besar banget 💗'): 'Sentuh gambar yang paling '+(q.kind==='besar'?'besar':'kecil')+', ya!'}/>
}
