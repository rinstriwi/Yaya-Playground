/**
 * Finds the contiguous light region around a tapped pixel.
 * Dark SVG ink acts as the boundary. Regions that reach the canvas edge
 * are rejected so tapping the outside/background cannot flood the whole page.
 */
export function findFloodFillRegion(
  source: ImageData,
  startX: number,
  startY: number,
  barrierThreshold = 215,
): Int32Array | null {
  const { width, height, data } = source
  const x = Math.max(0, Math.min(width - 1, Math.floor(startX)))
  const y = Math.max(0, Math.min(height - 1, Math.floor(startY)))
  const start = y * width + x

  const luminanceAt = (pixelIndex: number) => {
    const offset = pixelIndex * 4
    return 0.2126 * data[offset] + 0.7152 * data[offset + 1] + 0.0722 * data[offset + 2]
  }

  // The tap landed on a dark outline; there is no fillable area here.
  if (luminanceAt(start) <= barrierThreshold) return null

  const total = width * height
  const visited = new Uint8Array(total)
  const queue = new Int32Array(total)
  let head = 0
  let tail = 0
  let touchesCanvasEdge = false

  queue[tail++] = start
  visited[start] = 1

  while (head < tail) {
    const current = queue[head++]
    const cx = current % width
    const cy = Math.floor(current / width)

    if (cx === 0 || cy === 0 || cx === width - 1 || cy === height - 1) {
      touchesCanvasEdge = true
      break
    }

    const left = cx > 0 ? current - 1 : -1
    const right = cx < width - 1 ? current + 1 : -1
    const up = cy > 0 ? current - width : -1
    const down = cy < height - 1 ? current + width : -1

    if (left >= 0 && !visited[left] && luminanceAt(left) > barrierThreshold) {
      visited[left] = 1
      queue[tail++] = left
    }
    if (right >= 0 && !visited[right] && luminanceAt(right) > barrierThreshold) {
      visited[right] = 1
      queue[tail++] = right
    }
    if (up >= 0 && !visited[up] && luminanceAt(up) > barrierThreshold) {
      visited[up] = 1
      queue[tail++] = up
    }
    if (down >= 0 && !visited[down] && luminanceAt(down) > barrierThreshold) {
      visited[down] = 1
      queue[tail++] = down
    }
  }

  if (touchesCanvasEdge || tail < 4) return null
  return queue.slice(0, tail)
}

/** Paints a set of flood-filled pixels into a transparent fill-layer ImageData. */
export function applyColorToPixels(target: ImageData, pixels: Int32Array, hex: string): void {
  const normalized = hex.replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) return

  const red = Number.parseInt(normalized.slice(0, 2), 16)
  const green = Number.parseInt(normalized.slice(2, 4), 16)
  const blue = Number.parseInt(normalized.slice(4, 6), 16)

  for (let i = 0; i < pixels.length; i += 1) {
    const offset = pixels[i] * 4
    target.data[offset] = red
    target.data[offset + 1] = green
    target.data[offset + 2] = blue
    target.data[offset + 3] = 255
  }
}
