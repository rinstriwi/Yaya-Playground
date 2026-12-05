import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import GameLayout from '../components/GameLayout'
import ColorGame from '../games/color/ColorGame'
import AnimalGame from '../games/animals/AnimalGame'
import CountingGame from '../games/counting/CountingGame'
import ShapeGame from '../games/shapes/ShapeGame'
import FashionGame from '../games/fashion/FashionGame'
import SizeGame from '../games/size/SizeGame'
import ColoringGame from '../games/coloring/ColoringGame'
import ColoringPainter from '../games/coloring/ColoringPainter'
import SanrioColoringGame from '../games/coloring/SanrioColoringGame'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/games/color" element={<GameLayout title="Color Quest" subtitle="Yuk, temukan warna yang tepat!" emoji="🎨"><ColorGame /></GameLayout>} />
      <Route path="/games/coloring" element={<GameLayout title="Mewarnai Ceria" subtitle="Pilih gambar dan warnai sesukamu!" emoji="🖍️"><ColoringGame /></GameLayout>} />
      <Route path="/games/coloring/paint/:category/:itemId" element={<GameLayout title="Mewarnai Ceria" subtitle="Pilih warna dan sentuh bagian gambarnya!" emoji="🖍️"><ColoringPainter /></GameLayout>} />
      <Route path="/games/coloring/sanrio" element={<GameLayout title="Sanrio Coloring" subtitle="Warnai karakter Sanrio favoritmu!" emoji="🎀"><SanrioColoringGame /></GameLayout>} />
      <Route path="/games/animals" element={<GameLayout title="Animal Friends" subtitle="Kenali teman-teman hewan! 🐾" emoji="🐻"><AnimalGame /></GameLayout>} />
      <Route path="/games/counting" element={<GameLayout title="Counting Garden" subtitle="Ayo berhitung bersama!" emoji="🌷"><CountingGame /></GameLayout>} />
      <Route path="/games/shapes" element={<GameLayout title="Shape Master" subtitle="Temukan bentuk yang cocok!" emoji="⭐"><ShapeGame /></GameLayout>} />
      <Route path="/games/size" element={<GameLayout title="Big & Small" subtitle="Yuk, cari benda yang paling besar atau paling kecil!" emoji="🐘"><SizeGame /></GameLayout>} />
      <Route path="/games/fashion" element={<GameLayout title="Fashion Studio" subtitle="Mix, match, dan buat gaya sendiri!" emoji="👗"><FashionGame /></GameLayout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
