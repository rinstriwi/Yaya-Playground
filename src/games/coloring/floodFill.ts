type BoundaryOptions = { darkThreshold?: number; dilationRadius?: number }

/**
 * Converts anti-aliased artwork into a private binary boundary mask.
 * Only dark ink is expanded; the visible artwork is never modified.
 * A small local dilation closes tiny raster gaps without allowing the
 * flood-fill to cross unrelated regions.
 */
export function createBoundaryMask(source: ImageData, options: BoundaryOptions = {}): ImageData {
  const darkThreshold = options.darkThreshold ?? 220
  const radius = options.dilationRadius ?? 2
  const { width, height, data } = source
  const dark = new Uint8Array(width * height)
  const output = new ImageData(width, height)
  output.data.fill(255)

  for (let pixel = 0; pixel < dark.length; pixel += 1) {
    const offset = pixel * 4
    const alpha = data[offset + 3]
    const luminance = 0.2126 * data[offset] + 0.7152 * data[offset + 1] + 0.0722 * data[offset + 2]
    if (alpha > 20 && luminance < darkThreshold) dark[pixel] = 1
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let isBoundary = false
      for (let dy = -radius; dy <= radius && !isBoundary; dy += 1) {
        for (let dx = -radius; dx <= radius; dx += 1) {
          if (dx * dx + dy * dy > radius * radius) continue
          const nx = x + dx
          const ny = y + dy
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && dark[ny * width + nx]) {
            isBoundary = true
            break
          }
        }
      }
      if (isBoundary) {
        const offset = (y * width + x) * 4
        output.data[offset] = 0
        output.data[offset + 1] = 0
        output.data[offset + 2] = 0
        output.data[offset + 3] = 255
      }
    }
  }
  return output
}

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

/**
 * Fills the small anti-aliased halo just inside an outline. Candidates must
 * be adjacent to the already-found region, sit inside the private boundary
 * mask, and not be dark ink in the original artwork. This cannot cross a
 * real black line or recursively spread into a neighbouring region.
 */
export function expandRegionToOutline(
  source: ImageData,
  boundary: ImageData,
  region: Int32Array,
  radius = 1,
  inkThreshold = 55,
): Int32Array {
  const { width, height, data } = source
  const boundaryData = boundary.data
  const included = new Uint8Array(width * height)
  const result: number[] = []
  for (const pixel of region) {
    if (!included[pixel]) { included[pixel] = 1; result.push(pixel) }
  }

  const luminance = (pixels: Uint8ClampedArray, pixel: number) => {
    const offset = pixel * 4
    return 0.2126 * pixels[offset] + 0.7152 * pixels[offset + 1] + 0.0722 * pixels[offset + 2]
  }

  for (const pixel of region) {
    const x = pixel % width
    const y = Math.floor(pixel / width)
    for (let dy = -radius; dy <= radius; dy += 1) {
      for (let dx = -radius; dx <= radius; dx += 1) {
        if (dx === 0 && dy === 0 || dx * dx + dy * dy > radius * radius) continue
        const nx = x + dx
        const ny = y + dy
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue
        const candidate = ny * width + nx
        if (included[candidate]) continue
        // Only touch the locally expanded boundary, never ordinary neighbour pixels.
        if (luminance(boundaryData, candidate) > 128) continue
        // Preserve the actual ink; this admits white/grey anti-alias pixels only.
        if (luminance(data, candidate) <= inkThreshold) continue
        included[candidate] = 1
        result.push(candidate)
      }
    }
  }
  return Int32Array.from(result)
}

/** Paints a set of flood-filled pixels into a transparent fill-layer ImageData. */
export function applyColorToPixels(target: ImageData, pixels: Int32Array, hex: string, glitter = false): void {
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
    // Deterministic tiny highlights keep the glitter texture stable between repaints.
    if (glitter && ((pixels[i] * 37 + i * 17) % 257) < 4) {
      target.data[offset] = 255
      target.data[offset + 1] = 255
      target.data[offset + 2] = 255
    }
  }
}
