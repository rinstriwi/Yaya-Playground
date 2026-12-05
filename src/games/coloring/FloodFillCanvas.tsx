import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { applyColorToPixels, createBoundaryMask, expandRegionToOutline, findFloodFillRegion } from './floodFill'

const RENDER_WIDTH = 512

type FloodFillCanvasProps = { imageSrc: string; color: string; glitter?: boolean; imageLabel: string; onComplete?: () => void }

/** Renders an artwork with its natural aspect ratio and keeps flood-fill coordinates in canvas space. */
export default function FloodFillCanvas({ imageSrc, color, glitter = false, imageLabel, onComplete }: FloodFillCanvasProps) {
  const visibleCanvasRef = useRef<HTMLCanvasElement>(null)
  const baseCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const lineCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const fillCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState('Memuat gambar...')

  useEffect(() => {
    let cancelled = false
    setReady(false)
    setMessage('Memuat gambar...')
    const image = new Image()
    image.onload = () => {
      if (cancelled || !visibleCanvasRef.current) return
      const width = RENDER_WIDTH
      const height = Math.max(1, Math.round(width * image.naturalHeight / image.naturalWidth))
      const baseCanvas = document.createElement('canvas')
      const lineCanvas = document.createElement('canvas')
      const fillCanvas = document.createElement('canvas')
      const canvases = [baseCanvas, lineCanvas, fillCanvas]
      canvases.forEach(canvas => { canvas.width = width; canvas.height = height })
      visibleCanvasRef.current.width = width
      visibleCanvasRef.current.height = height

      const baseContext = baseCanvas.getContext('2d', { willReadFrequently: true })
      const lineContext = lineCanvas.getContext('2d', { willReadFrequently: true })
      const visibleContext = visibleCanvasRef.current.getContext('2d')
      if (!baseContext || !lineContext || !visibleContext) { setMessage('Canvas tidak tersedia di browser ini.'); return }

      baseContext.fillStyle = '#FFFFFF'
      baseContext.fillRect(0, 0, width, height)
      baseContext.drawImage(image, 0, 0, width, height)
      const sourceCanvas = document.createElement('canvas')
      sourceCanvas.width = width
      sourceCanvas.height = height
      const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true })
      if (!sourceContext) { setMessage('Canvas tidak tersedia di browser ini.'); return }
      sourceContext.fillStyle = '#FFFFFF'
      sourceContext.fillRect(0, 0, width, height)
      sourceContext.drawImage(image, 0, 0, width, height)
      const boundary = createBoundaryMask(sourceContext.getImageData(0, 0, width, height), { darkThreshold: 220, dilationRadius: 2 })
      baseContext.putImageData(boundary, 0, 0)

      lineContext.clearRect(0, 0, width, height)
      lineContext.drawImage(image, 0, 0, width, height)
      const ink = lineContext.getImageData(0, 0, width, height)
      for (let i = 0; i < ink.data.length; i += 4) {
        const alpha = ink.data[i + 3] / 255
        const luminance = 0.2126 * ink.data[i] + 0.7152 * ink.data[i + 1] + 0.0722 * ink.data[i + 2]
        ink.data[i] = 23; ink.data[i + 1] = 23; ink.data[i + 2] = 23
        ink.data[i + 3] = Math.round(((255 - luminance) / 255) * alpha * 255)
      }
      lineContext.putImageData(ink, 0, 0)
      baseCanvasRef.current = baseCanvas
      sourceCanvasRef.current = sourceCanvas
      lineCanvasRef.current = lineCanvas
      fillCanvasRef.current = fillCanvas
      visibleContext.fillStyle = '#FFFFFF'
      visibleContext.fillRect(0, 0, width, height)
      visibleContext.drawImage(lineCanvas, 0, 0)
      setReady(true)
      setMessage('Gambarnya siap! Pilih warna, lalu sentuh bagian gambarnya.')
    }
    image.onerror = () => { if (!cancelled) setMessage('Gambar belum bisa dimuat. Coba pilih gambar lain, ya.') }
    image.src = imageSrc
    return () => { cancelled = true; image.onload = null; image.onerror = null }
  }, [imageSrc])

  const repaint = useCallback(() => {
    const canvas = visibleCanvasRef.current
    const lineCanvas = lineCanvasRef.current
    const fillCanvas = fillCanvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || !lineCanvas || !fillCanvas) return
    context.fillStyle = '#FFFFFF'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(fillCanvas, 0, 0)
    context.drawImage(lineCanvas, 0, 0)
  }, [])

  const handlePaint = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = visibleCanvasRef.current
    const baseCanvas = baseCanvasRef.current
    const sourceCanvas = sourceCanvasRef.current
    const fillCanvas = fillCanvasRef.current
    if (!ready || !canvas || !baseCanvas || !sourceCanvas || !fillCanvas) return
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.max(0, Math.min(canvas.width - 1, Math.floor((event.clientX - rect.left) * canvas.width / rect.width)))
    const y = Math.max(0, Math.min(canvas.height - 1, Math.floor((event.clientY - rect.top) * canvas.height / rect.height)))
    const baseContext = baseCanvas.getContext('2d', { willReadFrequently: true })
    const fillContext = fillCanvas.getContext('2d', { willReadFrequently: true })
    if (!baseContext || !fillContext) return
    const boundary = baseContext.getImageData(0, 0, canvas.width, canvas.height)
    const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true })
    if (!sourceContext) return
    const source = sourceContext.getImageData(0, 0, canvas.width, canvas.height)
    const region = findFloodFillRegion(boundary, x, y, 225)
    if (!region) { setMessage('Coba sentuh bagian putih di dalam garis, ya!'); return }
    const paintRegion = expandRegionToOutline(source, boundary, region, 2, 55)
    const fillData = fillContext.getImageData(0, 0, canvas.width, canvas.height)
    applyColorToPixels(fillData, paintRegion, color, glitter)
    fillContext.putImageData(fillData, 0, 0)
    repaint()
    setMessage(`Yeay! Bagian ${imageLabel.toLowerCase()} berhasil diwarnai.`)
  }

  const handleReset = () => {
    const fillCanvas = fillCanvasRef.current
    const fillContext = fillCanvas?.getContext('2d')
    if (!fillCanvas || !fillContext) return
    fillContext.clearRect(0, 0, fillCanvas.width, fillCanvas.height)
    repaint()
    setMessage('Gambarnya sudah bersih. Ayo warnai lagi!')
  }

  return <div className="mx-auto w-full max-w-[480px]"><div className="overflow-hidden rounded-2xl border-2 border-pink-100 bg-white shadow-sm"><canvas ref={visibleCanvasRef} width={RENDER_WIDTH} height={RENDER_WIDTH} onPointerDown={handlePaint} role="img" aria-label={`Area mewarnai ${imageLabel}`} className="block h-auto w-full select-none" style={{ touchAction: 'none', cursor: ready ? 'crosshair' : 'wait' }}/></div><p aria-live="polite" className="mt-2 min-h-5 text-center text-xs font-bold text-slate-500">{message}</p><button type="button" onClick={handleReset} disabled={!ready} className="mt-2 w-full rounded-xl border-2 border-pink-100 bg-white px-4 py-2 text-sm font-extrabold text-pink-600 disabled:opacity-40">Hapus warna gambar ini</button><button type="button" onClick={onComplete} disabled={!ready} className="primary-button mt-3 w-full disabled:opacity-40">Selesai mewarnai 🎉</button></div>
}
