import { useState } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'

type Category='dress'|'top'|'bottom'|'shoes'|'hair'|'accessory'|'theme'
type Item={name:string;color:string;kind:string}
const wardrobe:Record<Category,Item[]> = {
 dress:[['Lavender Dream','#bd91e8','dress'],['Pink Sweetie','#f28db9','dress'],['Sunshine','#f4c75e','dress'],['Blue Sky','#8fc8ed','dress'],['Cherry Pop','#e86c88','dress'],['Mint Garden','#9bd5bc','dress'],['Kuromi Night','#7552a5','dress'],['Rainbow','#e9a7d5','dress'],['Floral Peach','#f3b58f','dress']].map(([name,color,kind])=>({name,color,kind})),
 top:[['Pink Tee','#f28db9','top'],['Purple Puff','#b78be0','top'],['Sunny Top','#f3ca64','top'],['Blue Blouse','#8fc8ed','top'],['Mint Top','#9bd5bc','top'],['Heart Tee','#e77d9f','top']].map(([name,color,kind])=>({name,color,kind})),
 bottom:[['Lilac Skirt','#bd91e8','bottom'],['Pink Skirt','#f28db9','bottom'],['Denim Shorts','#6688b8','bottom'],['Cream Pants','#ead8bd','bottom'],['Purple Pants','#9b7ac4','bottom'],['Mint Skirt','#9bd5bc','bottom']].map(([name,color,kind])=>({name,color,kind})),
 shoes:[['Mary Jane','#a879d0','shoe'],['Pink Sneaker','#ed9fbd','shoe'],['White Sneaker','#eee9f0','shoe'],['Yellow Boots','#efc45e','shoe'],['Blue Shoes','#83b8e4','shoe'],['Purple Boots','#8e68b8','shoe']].map(([name,color,kind])=>({name,color,kind})),
 hair:[['Wavy Bob','#29232b','hair'],['Twin Buns','#3a2930','hair'],['Long Curls','#241d26','hair'],['Pink Clips','#d88ac0','hair'],['Lavender Bow','#b985e8','hair']].map(([name,color,kind])=>({name,color,kind})),
 accessory:[['Flower Bag','#f2a6ca','bag'],['Star Wand','#f4cf6c','wand'],['Pearl Necklace','#fff0d2','necklace'],['Purple Crown','#b78be0','crown'],['Heart Glasses','#ed8cb6','glasses']].map(([name,color,kind])=>({name,color,kind})),
 theme:[['Kuromi Punk','#7951a6','dress'],['My Melody Sweet','#f3a5c7','dress'],['Cinnamoroll Cloud','#a9d9f5','dress'],['Pompompurin Pudding','#f2cf70','dress'],['Hello Kitty Bow','#f18ca7','dress'],['Capybara Picnic','#c99a69','dress']].map(([name,color,kind])=>({name,color,kind})),
}
const labels:Record<Category,string>={dress:'👗 Dress',top:'👚 Atasan',bottom:'🩳 Bawahan',shoes:'👟 Sepatu',hair:'🎀 Rambut',accessory:'💎 Aksesori',theme:'🌈 Themes'}
const characters=[{name:'Yaya',skin:'#f4c6a5',hair:'#33252d'},{name:'Mimi',skin:'#e9ad86',hair:'#5a342c'},{name:'Luna',skin:'#f7d6bd',hair:'#382d55'}]
export default function FashionGame(){
 const [character,setCharacter]=useState(0);const [category,setCategory]=useState<Category>('dress')
 const [outfit,setOutfit]=useState<Partial<Record<Category,Item>>>({})
 const equip=(item:Item)=>setOutfit(o=>({...o,[category]:item}))
 const reset=()=>setOutfit({})
 const top=outfit.top;const bottom=outfit.bottom;const dress=outfit.dress
 return <div className="game-panel p-4 md:p-7">
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-black text-slate-800">My fashion corner ✨</h2><p className="text-sm font-bold text-slate-500">Pilih baju, lalu seret ke boneka atau ketuk untuk memasang.</p></div><button className="soft-button" onClick={reset}><RotateCcw size={16}/> Reset outfit</button></div>
  <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
   <div className="doll-stage" onDragOver={e=>e.preventDefault()} onDrop={e=>{const raw=e.dataTransfer.getData('application/yaya-item');if(raw){const item=JSON.parse(raw) as Item;equip(item)}}}>
    <div className="mb-3 flex justify-center gap-2">{characters.map((c,i)=><button key={c.name} onClick={()=>setCharacter(i)} className={`character-pill ${character===i?'active':''}`}>{c.name}</button>)}</div>
    <div className="doll" aria-label={`Boneka ${characters[character].name}`}>
     <div className="doll-hair" style={{background:outfit.hair?.color??characters[character].hair}}/>
     <div className="doll-head" style={{background:characters[character].skin}}><span className="doll-eyes">•　•</span><span className="doll-smile">⌣</span></div>
     <div className="doll-neck" style={{background:characters[character].skin}}/>
     <div className="doll-body" style={{background:dress?.color??top?.color??'#f3a5c7'}}>{!dress&&!top&&<span>♡</span>}</div>
     <div className="doll-arms"><i/><i/></div>
     <div className="doll-bottom" style={{background:dress?.color??bottom?.color??'#bd91e8'}}/>
     <div className="doll-legs"><i/><i/></div><div className="doll-shoes"><i/><i/></div>
     {outfit.accessory&&<div className="doll-accessory">{outfit.accessory.kind==='wand'?'⭐':outfit.accessory.kind==='bag'?'👜':outfit.accessory.kind==='crown'?'👑':outfit.accessory.kind==='glasses'?'💗':'🤍'}</div>}
    </div>
    <p className="mt-4 text-center text-sm font-extrabold text-purple-600"><Sparkles size={15} className="mr-1 inline"/> {outfit.dress?.name??outfit.top?.name??'Your lovely outfit'}</p>
    <p className="mt-1 text-center text-xs font-bold text-slate-400">Drop item di area boneka ini</p>
   </div>
   <div>
    <div className="mb-3 flex flex-wrap gap-2">{(Object.keys(labels) as Category[]).map(k=><button key={k} onClick={()=>setCategory(k)} className={`category-tab ${category===k?'active':''}`}>{labels[k]}</button>)}</div>
    <div className="wardrobe-grid">
     {wardrobe[category].map(item=><button key={item.name} draggable onDragStart={e=>e.dataTransfer.setData('application/yaya-item',JSON.stringify(item))} onClick={()=>equip(item)} className="wardrobe-item">
      <span className="wardrobe-swatch" style={{background:item.color}}>{item.kind==='dress'?'👗':item.kind==='top'?'👚':item.kind==='bottom'?'🩳':item.kind==='shoe'?'👟':item.kind==='hair'?'🎀':item.kind==='bag'?'👜':item.kind==='wand'?'⭐':item.kind==='crown'?'👑':item.kind==='glasses'?'🕶️':'🤍'}</span>
      <span>{item.name}</span><small>Tap / drag</small>
     </button>)}
    </div>
    <div className="mt-4 rounded-2xl bg-pink-50 p-4"><p className="text-sm font-black text-pink-600">💡 Fashion tip</p><p className="mt-1 text-xs font-bold leading-relaxed text-slate-500">Coba gabungkan atasan, bawahan, sepatu, rambut, dan aksesori. Pilih tema favoritmu untuk inspirasi outfit!</p></div>
   </div>
  </div>
 </div>
}