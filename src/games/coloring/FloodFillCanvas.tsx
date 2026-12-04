import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { applyColorToPixels, findFloodFillRegion } from './floodFill'

const CANVAS_SIZE = 512

type FloodFillCanvasProps = {
  imageSrc: string
  color: string
  imageLabel: string
  onComplete?: () => void
}

/**
 * Displays SVG line art and colors closed regions with a canvas flood-fill.
 * The SVG stays as the top outline layer, so the black drawing remains crisp.
 */
export default function FloodFillCanvas({ imageSrc, color, imageLabel, onComplete }: FloodFillCanvasProps) {
  const visibleCanvasRef = useRef<HTMLCanvasElement>(null)
  const baseCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const lineCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const fillCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('Memuat gambar...')

  useEffect(() => {
    setReady(false)
    setMessage('Memuat gambar...')

    const baseCanvas = document.createElement('canvas')
    const lineCanvas = document.createElement('canvas')
    const fillCanvas = document.createElement('canvas')
    ;[baseCanvas, lineCanvas, fillCanvas].forEach((canvas) => {
      canvas.width = CANVAS_SIZE
      canvas.height = CANVAS_SIZE
    })

    const baseContext = baseCanvas.getContext('2d', { willReadFrequently: true })
    const lineContext = lineCanvas.getContext('2d')
    const visibleContext = visibleCanvasRef.current?.getContext('2d')
    if (!baseContext || !lineContext || !visibleContext) {
      setMessage('Canvas tidak tersedia di browser ini.')
      return
    }

    const image = new Image()
    image.onload = () => {
      // Flood-fill source: white paper with the SVG's black ink on top.
      baseContext.fillStyle = '#FFFFFF'
      baseContext.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
      baseContext.drawImage(image, 0, 0, CANVAS_SIZE, CANVAS_SIZE)

      // Transparent line layer is drawn above the paint layer on every render.
      lineContext.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
      lineContext.drawImage(image, 0, 0, CANVAS_SIZE, CANVAS_SIZE)

      baseCanvasRef.current = baseCanvas
      lineCanvasRef.current = lineCanvas
      fillCanvasRef.current = fillCanvas
      setReady(true)
      setMessage('Pilih bagian gambar untuk mulai mewarnai!')

      visibleContext.fillStyle = '#FFFFFF'
      visibleContext.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
      visibleContext.drawImage(lineCanvas, 0, 0)
    }
    image.onerror = () => setMessage('Gambar belum bisa dimuat. Coba pilih hewan lain, ya.')
    image.src = imageSrc

    return () => {
      image.onload = null
      image.onerror = null
    }
  }, [imageSrc])

  const repaint = () => {
    const canvas = visibleCanvasRef.current
    const lineCanvas = lineCanvasRef.current
    const fillCanvas = fillCanvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || !lineCanvas || !fillCanvas) return

    context.fillStyle = '#FFFFFF'
    context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
    context.drawImage(fillCanvas, 0, 0)
    context.drawImage(lineCanvas, 0, 0)
  }

  const handlePaint = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = visibleCanvasRef.current
    const baseCanvas = baseCanvasRef.current
    const fillCanvas = fillCanvasRef.current
    if (!ready || !canvas || !baseCanvas || !fillCanvas) return

    const rect = canvas.getBoundingClientRect()
    const x = Math.floor(((event.clientX - rect.left) / rect.width) * CANVAS_SIZE)
    const y = Math.floor(((event.clientY - rect.top) / rect.height) * CANVAS_SIZE)
    const baseContext = baseCanvas.getContext('2d', { willReadFrequently: true })
    const fillContext = fillCanvas.getContext('2d')
    if (!baseContext || !fillContext) return

    const source = baseContext.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE)
    const region = findFloodFillRegion(source, x, y)
    if (!region) {
      setMessage('Pilih bagian gambar yang tertutup garis, ya!')
      return
    }

    const fillData = fillContext.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE)
    applyColorToPixels(fillData, region, color)
    fillContext.putImageData(fillData, 0, 0)
    repaint()
    setMessage('Bagus! Pilih warna lain atau bagian gambar lainnya.')
  }

  const handleReset = () => {
    const fillCanvas = fillCanvasRef.current
    const fillContext = fillCanvas?.getContext('2d')
    if (!fillCanvas || !fillContext) return
    fillContext.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)
    repaint()
    setMessage('Gambarnya sudah bersih. Ayo warnai lagi!')
  }

  return (
    <div className="mx-auto w-full max-w-[480px]">
      <div className="overflow-hidden rounded-2xl border-2 border-pink-100 bg-white shadow-sm">
        <canvas
          ref={visibleCanvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          onPointerDown={handlePaint}
          role="img"
          aria-label={`Area mewarnai ${imageLabel}`}
          className="block h-auto w-full select-none"
          style={{ touchAction: 'none', cursor: ready ? 'crosshair' : 'wait' }}
        />
      </div>
      <p aria-live="polite" className="mt-2 min-h-5 text-center text-xs font-bold text-slate-500">{message}</p>
      <button type="button" onClick={handleReset} disabled={!ready} className="mt-2 w-full rounded-xl border-2 border-pink-100 bg-white px-4 py-2 text-sm font-extrabold text-pink-600 disabled:opacity-40">
        Hapus warna gambar ini
      </button>
      <button type="button" onClick={onComplete} disabled={!ready} className="primary-button mt-3 w-full disabled:opacity-40">
        Selesai mewarnai 🎉
      </button>
    </div>
  )
}
