import { useState, type CSSProperties } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'
import SpeakButton from '../../components/SpeakButton'

type Category='dress'|'top'|'bottom'|'shoes'|'hair'|'accessory'|'theme'
type Item={name:string;color:string;kind:string;style?:'short'|'long'|'straight'|'wavy'|'hijab'|'skirt'|'pants'|'shorts'}
type ThemeKey='kuromi'|'melody'|'cinnamoroll'|'pompom'|'kitty'|'capybara'
const wardrobe:Record<Exclude<Category,'theme'>,Item[]> = {
 dress:[['Lavender Dream','#bd91e8','dress'],['Pink Sweetie','#f28db9','dress'],['Sunshine','#f4c75e','dress'],['Blue Sky','#8fc8ed','dress'],['Cherry Pop','#e86c88','dress'],['Mint Garden','#9bd5bc','dress'],['Rainbow','#e9a7d5','dress'],['Floral Peach','#f3b58f','dress']].map(([name,color,kind])=>({name,color,kind})),
 top:[['Pink Tee','#f28db9','top'],['Purple Puff','#b78be0','top'],['Sunny Top','#f3ca64','top'],['Blue Blouse','#8fc8ed','top'],['Mint Top','#9bd5bc','top'],['Heart Tee','#e77d9f','top']].map(([name,color,kind])=>({name,color,kind})),
 bottom:[{name:'Rok lilac',color:'#bd91e8',kind:'bottom',style:'skirt'},{name:'Rok pink',color:'#f28db9',kind:'bottom',style:'skirt'},{name:'Celana pendek denim',color:'#6688b8',kind:'bottom',style:'shorts'},{name:'Celana panjang cream',color:'#ead8bd',kind:'bottom',style:'pants'},{name:'Celana panjang ungu',color:'#9b7ac4',kind:'bottom',style:'pants'},{name:'Rok mint',color:'#9bd5bc',kind:'bottom',style:'skirt'}],
 shoes:[['Mary Jane','#a879d0','shoe'],['Pink Sneaker','#ed9fbd','shoe'],['White Sneaker','#eee9f0','shoe'],['Yellow Boots','#efc45e','shoe'],['Blue Shoes','#83b8e4','shoe'],['Purple Boots','#8e68b8','shoe']].map(([name,color,kind])=>({name,color,kind})),
 hair:[{name:'Rambut pendek',color:'#33252d',kind:'hair',style:'short'},{name:'Rambut panjang',color:'#33252d',kind:'hair',style:'long'},{name:'Rambut lurus',color:'#4b3028',kind:'hair',style:'straight'},{name:'Rambut bergelombang',color:'#3b2830',kind:'hair',style:'wavy'},{name:'Kerudung lavender',color:'#b985e8',kind:'hair',style:'hijab'}],
 accessory:[['Flower Bag','#f2a6ca','bag'],['Star Wand','#f4cf6c','wand'],['Pearl Necklace','#fff0d2','necklace'],['Purple Crown','#b78be0','crown'],['Heart Glasses','#ed8cb6','glasses']].map(([name,color,kind])=>({name,color,kind})),
}
const labels:Record<Category,string>={dress:'👗 Dress',top:'👚 Atasan',bottom:'🩳 Bawahan',shoes:'👟 Sepatu',hair:'🎀 Rambut',accessory:'💎 Aksesori',theme:'🌈 Themes'}
const characters=[{name:'Yaya',skin:'#f4c6a5',hair:'#33252d'},{name:'Mimi',skin:'#e9ad86',hair:'#5a342c'},{name:'Luna',skin:'#f7d6bd',hair:'#382d55'}]
const themes:Record<ThemeKey,{name:string;emoji:string;subtitle:string;bg:string;accent:string;dress:Item;hair:string;accessory:string;decor:string[]}>={
 kuromi:{name:'Kuromi',emoji:'😈',subtitle:'Ungu misterius, hitam, dan sedikit punk!',bg:'linear-gradient(145deg,#f0e3ff,#eadcf7 55%,#fce8f3)',accent:'#8051ad',dress:{name:'Kuromi Night Dress',color:'#76509f',kind:'dress'},hair:'#302337',accessory:'😈',decor:['💜','🖤','⭐']},
 melody:{name:'My Melody',emoji:'🐰',subtitle:'Pink lembut, manis, dan penuh bunga!',bg:'linear-gradient(145deg,#ffe4ef,#fff0f5 55%,#ffe8df)',accent:'#df83ad',dress:{name:'Melody Berry Dress',color:'#f3a5c7',kind:'dress'},hair:'#704b49',accessory:'🌸',decor:['🌷','💕','🎀']},
 cinnamoroll:{name:'Cinnamoroll',emoji:'☁️',subtitle:'Biru langit, putih awan, dan super dreamy!',bg:'linear-gradient(145deg,#e0f5ff,#edf8ff 55%,#e9e8ff)',accent:'#66a9d1',dress:{name:'Cinna Cloud Dress',color:'#9ed7f2',kind:'dress'},hair:'#8b675e',accessory:'☁️',decor:['☁️','💙','🫧']},
 pompom:{name:'Pompompurin',emoji:'🍮',subtitle:'Kuning puding dan cokelat yang hangat!',bg:'linear-gradient(145deg,#fff2c9,#fff7df 55%,#f9e6cb)',accent:'#c69a42',dress:{name:'Purin Pudding Dress',color:'#f2cf70',kind:'dress'},hair:'#74503a',accessory:'🍮',decor:['🍮','🌼','🤎']},
 kitty:{name:'Hello Kitty',emoji:'🎀',subtitle:'Merah, putih, dan pita yang ikonik!',bg:'linear-gradient(145deg,#ffe5e8,#fff4f4 55%,#ffe8f0)',accent:'#d96c83',dress:{name:'Kitty Bow Dress',color:'#ee8da3',kind:'dress'},hair:'#352a2c',accessory:'🎀',decor:['🎀','❤️','🌸']},
 capybara:{name:'Capybara',emoji:'🦫',subtitle:'Warna bumi, beige, dan suasana picnic!',bg:'linear-gradient(145deg,#f5e6d5,#fff3e4 55%,#e9f0dc)',accent:'#a77c56',dress:{name:'Cozy Picnic Dress',color:'#c99a69',kind:'dress'},hair:'#49352c',accessory:'🍊',decor:['🍊','🌿','🧺']},
}
const themeItems:Record<ThemeKey,Item[]>={
 kuromi:[{name:'Kuromi Punk Dress',color:'#76509f',kind:'dress'},{name:'Midnight Bow',color:'#302337',kind:'hair'},{name:'Kuromi Charm',color:'#b58ae0',kind:'crown'}],
 melody:[{name:'My Melody Sweet Dress',color:'#f3a5c7',kind:'dress'},{name:'Berry Hair Bow',color:'#d989b2',kind:'hair'},{name:'Flower Basket',color:'#f2a6ca',kind:'bag'}],
 cinnamoroll:[{name:'Cinnamoroll Cloud Dress',color:'#9ed7f2',kind:'dress'},{name:'Cloud Hair Clip',color:'#b9e6f7',kind:'hair'},{name:'Sky Blue Bag',color:'#8fc8ed',kind:'bag'}],
 pompom:[{name:'Pompompurin Pudding Dress',color:'#f2cf70',kind:'dress'},{name:'Caramel Beret',color:'#a87952',kind:'hair'},{name:'Pudding Bag',color:'#e6b65c',kind:'bag'}],
 kitty:[{name:'Hello Kitty Bow Dress',color:'#ee8da3',kind:'dress'},{name:'Red Ribbon',color:'#d94e61',kind:'hair'},{name:'Kitty Heart Bag',color:'#f18ca7',kind:'bag'}],
 capybara:[{name:'Capybara Picnic Dress',color:'#c99a69',kind:'dress'},{name:'Picnic Hat',color:'#b88a5f',kind:'hair'},{name:'Orange Picnic Bag',color:'#e9a05d',kind:'bag'}],
}
export default function FashionGame(){
 const [character,setCharacter]=useState(0);const [category,setCategory]=useState<Category>('theme');const [theme,setTheme]=useState<ThemeKey>('kuromi')
 const [outfit,setOutfit]=useState<Partial<Record<Exclude<Category,'theme'>,Item>>>({dress:themes.kuromi.dress})
 const active=themes[theme]
 const equip=(item:Item)=>setOutfit(o=>{const next={...o,[category as Exclude<Category,'theme'>]:item};if(category==='dress'){delete next.top;delete next.bottom}if(category==='top'||category==='bottom')delete next.dress;return next})
 const chooseTheme=(key:ThemeKey)=>{setTheme(key);setOutfit(o=>({...o,dress:themes[key].dress,hair:{name:`${themes[key].name} hair`,color:themes[key].hair,kind:'hair',style:'wavy'},accessory:{name:`${themes[key].name} charm`,color:themes[key].accent,kind:'crown'}}))}
 const reset=()=>setOutfit({dress:themes[theme].dress})
 const currentItems=category==='theme'?themeItems[theme]:wardrobe[category]
 const instruction='Selamat datang di Fashion Studio! Pilih tema favoritmu, lalu pilih baju, rambut, sepatu, dan aksesori. Ketuk baju untuk memakaikannya pada boneka.'
 return <div className="game-panel p-4 md:p-7">
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-black text-slate-800">My fashion corner ✨</h2><p className="text-sm font-bold text-slate-500">Pilih tema dan buat gaya favoritmu!</p></div><div className="flex flex-wrap gap-2"><SpeakButton text={instruction} label="Dengarkan cara main"/><button className="soft-button" onClick={reset}><RotateCcw size={16}/> Reset outfit</button></div></div>
  <div className="mb-5 rounded-3xl p-4 text-center" style={{background:active.bg,border:`2px solid ${active.accent}35`}}><div className="text-4xl">{active.emoji} <span className="text-2xl">{active.decor.join(' ')}</span></div><h3 className="mt-1 text-xl font-black" style={{color:active.accent}}>Tema {active.name}</h3><p className="text-sm font-bold text-slate-600">{active.subtitle}</p><div className="mt-3 flex flex-wrap justify-center gap-2">{(Object.keys(themes) as ThemeKey[]).map(key=><button key={key} onClick={()=>chooseTheme(key)} className={`theme-choice ${theme===key?'active':''}`} style={{'--theme-accent':themes[key].accent} as CSSProperties}>{themes[key].emoji} {themes[key].name}</button>)}</div></div>
  <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
   <div className="doll-stage" style={{background:active.bg,borderColor:`${active.accent}55`}} onDragOver={e=>e.preventDefault()} onDrop={e=>{const raw=e.dataTransfer.getData('application/yaya-item');if(raw){try{const item=JSON.parse(raw) as Item;const target:Exclude<Category,'theme'>=item.kind==='shoe'?'shoes':['bag','wand','crown','glasses','necklace'].includes(item.kind)?'accessory':item.kind as Exclude<Category,'theme'>;setOutfit(o=>({...o,[target]:item}))}catch{/* Ignore malformed drag data */}}}}>
    <div className="mb-3 flex justify-center gap-2">{characters.map((c,i)=><button key={c.name} onClick={()=>setCharacter(i)} className={`character-pill ${character===i?'active':''}`}>{c.name}</button>)}</div>
    <div className="text-center text-3xl">{active.decor[0]}　{active.decor[1]}</div>
    <div className="doll" aria-label={`Boneka ${characters[character].name}`}>
     <div className={`doll-hair ${outfit.hair?.style??'short'}`} style={{background:outfit.hair?.color??characters[character].hair}}/><div className="doll-head" style={{background:characters[character].skin}}><span className="doll-eyes">•　•</span><span className="doll-smile">⌣</span></div><div className="doll-neck" style={{background:characters[character].skin}}/>
     <div className={`doll-body ${outfit.dress?'wear-dress':outfit.top?'wear-top':'wear-basic'}`} style={{background:outfit.dress?.color??outfit.top?.color??'#f3a5c7',borderColor:active.accent}}>{!outfit.dress&&!outfit.top&&<span>♡</span>}</div><div className="doll-arms"><i/><i/></div>{!outfit.dress&&<div className={`doll-bottom ${outfit.bottom?.style??'skirt'}`} style={{background:outfit.bottom?.color??'#bd91e8',borderColor:active.accent}}/>}<div className="doll-legs"><i/><i/></div><div className="doll-shoes"><i/><i/></div>
     {outfit.accessory&&<div className="doll-accessory">{outfit.accessory.kind==='wand'?'⭐':outfit.accessory.kind==='bag'?'👜':outfit.accessory.kind==='crown'?'👑':outfit.accessory.kind==='glasses'?'💗':'🤍'}</div>}
    </div>
    <p className="mt-3 text-center text-sm font-extrabold" style={{color:active.accent}}><Sparkles size={15} className="mr-1 inline"/> {outfit.dress?.name??outfit.top?.name??'Your lovely outfit'}</p><p className="mt-1 text-center text-xs font-bold text-slate-500">Drop item di area boneka ini</p>
   </div>
   <div><div className="mb-3 flex flex-wrap gap-2">{(Object.keys(labels) as Category[]).filter(k=>k!=='theme').map(k=><button key={k} onClick={()=>setCategory(k)} className={`category-tab ${category===k?'active':''}`}>{labels[k]}</button>)}</div>
    <div className="mb-3 rounded-2xl p-3" style={{background:`${active.accent}15`}}><p className="text-sm font-black" style={{color:active.accent}}>Koleksi {active.name} {active.emoji}</p><p className="text-xs font-bold text-slate-500">Item tema berubah mengikuti pilihan tema di atas.</p></div>
    <div className="wardrobe-grid">{currentItems.map(item=><button key={item.name} draggable onDragStart={e=>e.dataTransfer.setData('application/yaya-item',JSON.stringify(item))} onClick={()=>{if(category==='theme')return;equip(item)}} className="wardrobe-item"><span className="wardrobe-swatch" style={{background:item.color}}>{item.kind==='dress'?'👗':item.kind==='top'?'👚':item.kind==='bottom'?'🩳':item.kind==='shoe'?'👟':item.kind==='hair'?(item.style==='hijab'?'🧕':'💇‍♀️'):item.kind==='bag'?'👜':item.kind==='wand'?'⭐':item.kind==='crown'?'👑':item.kind==='glasses'?'🕶️':'🤍'}</span><span>{item.name}</span><small>{category==='theme'?'Koleksi tema':'Tap / drag'}</small></button>)}</div>
    <div className="mt-4 rounded-2xl bg-pink-50 p-4"><p className="text-sm font-black text-pink-600">💡 Fashion tip</p><p className="mt-1 text-xs font-bold leading-relaxed text-slate-500">Ganti tema untuk mengubah warna panggung, dekorasi, rambut, aksesori, dan koleksi outfit. Coba semuanya, ya!</p></div>
   </div>
  </div>
 </div>
}
