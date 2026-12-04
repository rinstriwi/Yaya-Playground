import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const games = [
  { path: '/games/color', title: 'Warna Dasar', desc: 'Belajar merah, kuning, dan biru', emoji: '🌈', tone: 'from-pink-100 to-rose-50', tag: 'Mudah sekali' },
  { path: '/games/coloring', title: 'Mewarnai Ceria', desc: 'Warnai hewan, buah, putri, dan alam', emoji: '🖍️', tone: 'from-yellow-100 to-orange-50', tag: 'Kreasi bebas' },
  { path: '/games/animals', title: 'Animal Friends', desc: 'Tebak hewan-hewan lucu', emoji: '🦁', tone: 'from-amber-100 to-orange-50', tag: 'Tebak hewan' },
  { path: '/games/counting', title: 'Counting Garden', desc: 'Belajar berhitung sambil bermain', emoji: '🌼', tone: 'from-emerald-100 to-lime-50', tag: 'Angka 1–10' },
  { path: '/games/shapes', title: 'Shape Master', desc: 'Kenali bentuk di sekitar kita', emoji: '🔷', tone: 'from-sky-100 to-cyan-50', tag: '7 bentuk' },
  { path: '/games/fashion', title: 'Fashion Studio', desc: 'Buat outfit paling menggemaskan', emoji: '👗', tone: 'from-purple-100 to-fuchsia-50', tag: 'Dress-up studio' },
  { path: '/games/size', title: 'Big & Small', desc: 'Pilih benda yang paling besar atau kecil', emoji: '🐘', tone: 'from-cyan-100 to-blue-50', tag: 'Belajar ukuran' },
]
export default function HomePage() {
  return (
    <main className="home-page min-h-screen overflow-hidden px-4 py-7 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-black text-pink-500"><span className="text-2xl">🌈</span> YAYA'S PLAYGROUND</div>
          <div className="rounded-full bg-white/80 px-4 py-2 text-xs font-extrabold text-purple-500 shadow-sm">PLAY • LEARN • GROW</div>
        </header>
        <section className="hero-card relative mb-10 overflow-hidden px-6 py-9 md:px-12 md:py-12">
          <div className="relative z-10 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-black text-pink-500"><Sparkles size={15}/> HELLO, LITTLE EXPLORER!</div>
            <h1 className="text-4xl font-black leading-tight text-slate-800 md:text-6xl">Hai, Yaya!<br/><span className="text-pink-500">Mau main apa</span> hari ini?</h1>
            <p className="mt-4 max-w-md text-base font-bold leading-relaxed text-slate-500">Tempat ajaib untuk belajar warna, angka, bentuk, hewan, dan berkreasi!</p>
            <div className="mt-6 flex items-center gap-2 text-sm font-extrabold text-purple-500"><Star size={17} fill="currentColor"/> Pilih permainan favoritmu</div>
          </div>
          <div className="hero-art" aria-hidden="true"><span>🦄</span><span>🌸</span><span>🦋</span><span>🌈</span><span>⭐</span></div>
          <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full bg-white/30 blur-2xl"/>
        </section>
        <div className="mb-5 flex items-end justify-between">
          <div><p className="text-xs font-black uppercase tracking-[.2em] text-pink-400">Pilih petualangan</p><h2 className="mt-1 text-2xl font-black text-slate-800">Let's play! ✨</h2></div>
          <span className="text-sm font-bold text-slate-400">7 permainan seru</span>
        </div>
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((g) => <Link key={g.path} to={g.path} className={`game-card group bg-gradient-to-br ${g.tone}`}>
            <div className="mb-5 flex items-start justify-between"><div className="game-emoji">{g.emoji}</div><span className="rounded-full bg-white/75 px-3 py-1 text-[11px] font-black text-slate-500">{g.tag}</span></div>
            <h3 className="text-xl font-black text-slate-800">{g.title}</h3><p className="mt-1 text-sm font-bold text-slate-500">{g.desc}</p>
            <div className="mt-5 flex items-center justify-between"><span className="text-sm font-black text-pink-500">Main sekarang</span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-pink-500 shadow-sm transition group-hover:translate-x-1"><ArrowRight size={18}/></span></div>
          </Link>)}
        </section>
        <footer className="mt-10 pb-4 text-center text-xs font-bold text-slate-400">Made with 💗 for Yaya · Have fun learning!</footer>
      </div>
    </main>
  )
}
