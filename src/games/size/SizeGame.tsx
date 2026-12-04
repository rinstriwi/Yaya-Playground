import { useState } from 'react'
import QuizShell from '../../components/QuizShell'

type Thing={id:string;label:string;emoji:string;size:number}
type Question={kind:'besar'|'kecil';things:Thing[];answer:string}
const sets:Thing[][]=[
 [{id:'ant',label:'Semut',emoji:'🐜',size:1},{id:'cat',label:'Kucing',emoji:'🐱',size:3},{id:'elephant',label:'Gajah',emoji:'🐘',size:4},{id:'rabbit',label:'Kelinci',emoji:'🐰',size:2}],
 [{id:'grape',label:'Anggur',emoji:'🍇',size:1},{id:'watermelon',label:'Semangka',emoji:'🍉',size:4},{id:'orange',label:'Jeruk',emoji:'🍊',size:2},{id:'apple',label:'Apel',emoji:'🍎',size:3}],
 [{id:'ladybug',label:'Kepik',emoji:'🐞',size:1},{id:'butterfly',label:'Kupu-kupu',emoji:'🦋',size:3},{id:'bird',label:'Burung',emoji:'🐦',size:2},{id:'whale',label:'Paus',emoji:'🐳',size:4}],
 [{id:'car',label:'Mobil',emoji:'🚗',size:2},{id:'bus',label:'Bus',emoji:'🚌',size:4},{id:'bike',label:'Sepeda',emoji:'🚲',size:3},{id:'skate',label:'Skateboard',emoji:'🛹',size:1}],
 [{id:'cup',label:'Gelas',emoji:'🥛',size:2},{id:'house',label:'Rumah',emoji:'🏠',size:4},{id:'ball',label:'Bola',emoji:'⚽',size:3},{id:'button',label:'Kancing',emoji:'🔘',size:1}],
]
const shuffle=<T,>(items:T[])=>[...items].sort(()=>Math.random()-.5)
function makeQuestions():Question[]{return shuffle(sets).map((things,index)=>{const kind=index%2===0?'besar':'kecil';const answer=[...things].sort((a,b)=>kind==='besar'?b.size-a.size:a.size-b.size)[0];return {kind,things:shuffle(things),answer:answer.id}})}
export default function SizeGame(){
 const [questions,setQuestions]=useState(makeQuestions);const [index,setIndex]=useState(0);const [score,setScore]=useState(0);const [selected,setSelected]=useState<string|null>(null);const done=index>=questions.length;const q=questions[index]
 const restart=()=>{setQuestions(makeQuestions());setIndex(0);setScore(0);setSelected(null)}
 if(done)return <QuizShell index={index} total={questions.length} score={score} question="" visual={null} options={[]} selected={null} correctId="" onAnswer={()=>{}} onNext={()=>{}} finished onRestart={restart}/>
 const prompt=q.kind==='besar'?'Mana yang paling BESAR?':'Mana yang paling KECIL?'
 return <QuizShell index={index} total={questions.length} score={score} question={prompt} visual={<div className="size-stage">{q.things.map(thing=><div key={thing.id} className="size-object"><span style={{fontSize:`${24+thing.size*12}px`}}>{thing.emoji}</span><small>{thing.label}</small></div>)}</div>} options={q.things.map(thing=>({id:thing.id,label:thing.label,visual:<span className="option-emoji">{thing.emoji}</span>}))} selected={selected} correctId={q.answer} onAnswer={id=>{setSelected(id);if(id===q.answer)setScore(s=>s+1)}} onNext={()=>{setIndex(i=>i+1);setSelected(null)}} finished={false} onRetry={()=>setSelected(null)} onRestart={restart} feedback={selected?(selected===q.answer?'Betul! Kamu hebat membandingkan ukuran! 🎉':'Yuk, perhatikan ukuran benda-bendanya lagi! 💗'): 'Pilih benda yang paling '+(q.kind==='besar'?'besar':'kecil')+', ya!'}/>
}
