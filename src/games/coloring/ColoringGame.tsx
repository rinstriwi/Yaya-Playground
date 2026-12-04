import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import SpeakButton from '../../components/SpeakButton'
import FloodFillCanvas from './FloodFillCanvas'
import { coloringAnimals } from './animals'

type Picture = 'animals' | 'fruits' | 'princess' | 'scenery'
type NonAnimalPicture = Exclude<Picture, 'animals'>

const pictures: { id: Picture; name: string; prompt: string }[] = [
  { id: 'animals', name: 'Hewan', prompt: 'Pilih hewan yang ingin kamu warnai!' },
  { id: 'fruits', name: 'Buah', prompt: 'Yuk warnai buah stroberi!' },
  { id: 'princess', name: 'Putri', prompt: 'Yuk warnai putri dan gaunnya!' },
  { id: 'scenery', name: 'Pemandangan', prompt: 'Yuk warnai pemandangan yang indah!' },
]

const palette = [
  { name: 'Merah', value: '#F04455' },
  { name: 'Kuning', value: '#FFD447' },
  { name: 'Biru', value: '#4399E8' },
  { name: 'Hijau', value: '#4DBB78' },
  { name: 'Oranye', value: '#FF963D' },
  { name: 'Ungu', value: '#A77BE8' },
  { name: 'Pink', value: '#F49AC2' },
  { name: 'Cokelat', value: '#A66A45' },
  { name: 'Hitam', value: '#46505C' },
  { name: 'Putih', value: '#FFFFFF' },
]

const outline = {
  stroke: '#51495A',
  strokeWidth: 4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Art({ picture, fills, paint }: { picture: NonAnimalPicture; fills: Record<string, string>; paint: (part: string) => void }) {
  const shape = (id: string, fallback = '#FFFFFF') => ({
    fill: fills[id] ?? fallback,
    ...outline,
    onClick: () => paint(id),
    style: { cursor: 'pointer' },
  })

  return (
    <svg viewBox="0 0 340 250" className="mx-auto block h-auto w-full max-w-[480px]" role="img" aria-label="Gambar untuk diwarnai">
      {picture === 'fruits' && (
        <g>
          <path d="M170 75 C125 40 71 87 94 151 C111 202 143 221 170 205 C197 221 229 202 246 151 C269 87 215 40 170 75Z" {...shape('fruit', '#FFFDFB')} />
          <path d="M170 75 Q153 40 131 43 Q139 72 170 82 Q184 45 213 43 Q206 73 170 82Z" {...shape('leaf', '#FFFFFF')} />
          {[120, 150, 190, 220].map((x, i) => <path key={i} d={`M${x} ${115 + (i % 2) * 25} l-3 7`} stroke="#51495A" strokeWidth="4" strokeLinecap="round" />)}
        </g>
      )}
      {picture === 'princess' && (
        <g>
          <circle cx="170" cy="66" r="37" {...shape('hair', '#FFFDFB')} />
          <path d="M140 65 Q130 20 170 22 Q210 20 200 65 Q190 44 170 48 Q150 44 140 65Z" {...shape('hairTop', '#FFFFFF')} />
          <circle cx="157" cy="68" r="4" fill="#51495A" />
          <circle cx="183" cy="68" r="4" fill="#51495A" />
          <path d="M162 83 Q170 91 178 83" fill="none" {...outline} />
          <path d="M151 104 L189 104 L211 217 L129 217Z" {...shape('dress', '#FFFFFF')} />
          <path d="M151 105 L127 125 L104 169 L119 178 L151 143 M189 105 L213 125 L236 169 L221 178 L189 143" {...shape('sleeves', '#FFFFFF')} />
          <path d="M145 112 L195 112 L189 137 L151 137Z" {...shape('bodice', '#FFFFFF')} />
          <path d="M154 27 L160 8 L171 24 L184 8 L189 28Z" {...shape('crown', '#FFD447')} />
        </g>
      )}
      {picture === 'scenery' && (
        <g>
          <circle cx="270" cy="48" r="27" {...shape('sun', '#FFD447')} />
          <path d="M30 175 Q80 95 140 175 Q200 80 270 175 L320 220 L20 220Z" {...shape('mountains', '#FFFFFF')} />
          <path d="M20 197 Q90 165 160 198 Q240 160 320 195 L320 235 L20 235Z" {...shape('grass', '#FFFFFF')} />
          <path d="M96 219 Q96 184 96 160 M96 183 Q65 155 52 175 Q68 199 96 192 M96 183 Q122 154 139 174 Q124 198 96 192" {...shape('tree', '#FFFFFF')} />
          <path d="M178 65 Q194 44 210 65 Q227 43 243 65" fill="none" {...outline} />
        </g>
      )}
    </svg>
  )
}

export default function ColoringGame() {
  const [picture, setPicture] = useState<Picture>('animals')
  const [animalId, setAnimalId] = useState('cat')
  const [color, setColor] = useState(palette[0].value)
  const [fills, setFills] = useState<Record<string, string>>({})
  const [resetKey, setResetKey] = useState(0)

  const selected = pictures.find((item) => item.id === picture)!
  const selectedAnimal = coloringAnimals.find((animal) => animal.id === animalId) ?? coloringAnimals[0]
  const instruction = picture === 'animals'
    ? `Yuk warnai ${selectedAnimal.name.toLowerCase()} yang lucu! Pilih warna, lalu sentuh bagian gambarnya.`
    : `${selected.prompt} Pilih warna, lalu sentuh bagian gambarnya.`

  const reset = () => {
    setFills({})
    setResetKey((current) => current + 1)
  }

  const changePicture = (nextPicture: Picture) => {
    setPicture(nextPicture)
    reset()
  }

  return (
    <div className="game-panel mx-auto max-w-3xl p-4 md:p-7">
      <div className="mb-5 text-center">
        <h2 className="text-xl font-black text-slate-800">Pilih gambar yang mau diwarnai!</h2>
        <p className="mt-1 text-sm font-bold text-slate-500">Pilih warna, lalu sentuh bagian gambarnya.</p>
        <div className="mt-3 flex justify-center">
          <SpeakButton text="Pilih gambar yang mau diwarnai. Pilih warna, lalu sentuh bagian gambarnya." label="Dengarkan cara bermain" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {pictures.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => changePicture(item.id)}
            aria-pressed={picture === item.id}
            className={`rounded-2xl border-2 p-3 text-center font-extrabold transition ${picture === item.id ? 'border-pink-400 bg-pink-50 text-pink-600' : 'border-slate-100 bg-white text-slate-600'}`}
          >
            <span className="block text-sm sm:text-base">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="my-5 rounded-3xl border-2 border-dashed border-pink-200 bg-pink-50/40 p-3">
        <p className="mb-3 text-center text-sm font-black text-purple-600">{instruction}</p>

        {picture === 'animals' ? (
          <>
            <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {coloringAnimals.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => {
                    setAnimalId(animal.id)
                    setResetKey((current) => current + 1)
                  }}
                  aria-pressed={animalId === animal.id}
                  className={`rounded-xl border-2 bg-white p-1.5 text-center transition ${animalId === animal.id ? 'border-pink-400 ring-2 ring-pink-100' : 'border-pink-100'}`}
                >
                  <img src={animal.image} alt={`Gambar ${animal.name}`} className="mx-auto aspect-square w-full object-contain" loading="lazy" />
                  <span className="block pb-1 text-xs font-extrabold text-slate-600">{animal.name}</span>
                </button>
              ))}
            </div>
            <FloodFillCanvas
              key={`${selectedAnimal.id}-${resetKey}`}
              imageSrc={selectedAnimal.image}
              color={color}
              imageLabel={selectedAnimal.name}
            />
          </>
        ) : (
          <>
            <Art picture={picture} fills={fills} paint={(part) => setFills((current) => ({ ...current, [part]: color }))} />
            <p className="mt-2 text-center text-xs font-bold text-slate-400">Sentuh bagian gambar untuk mewarnai.</p>
          </>
        )}
      </div>

      <h3 className="mb-3 text-center font-black text-slate-700">Pilih warna favoritmu</h3>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {palette.map((item) => (
          <button
            key={item.name}
            type="button"
            title={item.name}
            aria-label={`Pilih warna ${item.name}`}
            aria-pressed={color === item.value}
            onClick={() => setColor(item.value)}
            className={`mx-auto h-10 w-10 rounded-full border-4 ${color === item.value ? 'border-slate-700 ring-2 ring-pink-200' : 'border-white shadow'}`}
            style={{ backgroundColor: item.value }}
          />
        ))}
      </div>

      {picture !== 'animals' && (
        <div className="mt-5 flex justify-center">
          <button className="soft-button" type="button" onClick={reset}><RotateCcw size={16} /> Hapus warna & mulai lagi</button>
        </div>
      )}
    </div>
  )
}
