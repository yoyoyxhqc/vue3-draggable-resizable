import type { MatchedLine, ReferenceLineMap } from './types'

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export type ResizeEdge = 'l' | 'r' | 't' | 'b'

function matchLine(
  value: number,
  lines: ReferenceLineMap['col'] | ReferenceLineMap['row']
): number | null {
  let matched: number | null = null
  let bestDistance = Infinity
  Object.values(lines).forEach((item) => {
    if (value >= item.min && value <= item.max) {
      const distance = Math.abs(value - item.value)
      if (distance < bestDistance) {
        bestDistance = distance
        matched = item.value
      }
    }
  })
  return matched
}

/**
 * Snap the moving edge(s) of a resize candidate rect to reference lines,
 * mirroring the drag behaviour (same ±5px window from getReferenceLineMap).
 * The opposite edge stays fixed, so width/height absorb the adjustment.
 */
export function snapResizeRect(
  rect: Rect,
  edges: ResizeEdge[],
  referenceLineMap: ReferenceLineMap | null
): { rect: Rect; matchedLine: MatchedLine } {
  const matchedLine: MatchedLine = { row: [], col: [] }
  if (!referenceLineMap) {
    return { rect, matchedLine }
  }
  let { x, y, w, h } = rect
  if (edges.includes('l')) {
    const match = matchLine(x, referenceLineMap.col)
    if (match !== null) {
      w += x - match
      x = match
      matchedLine.col.push(match)
    }
  }
  if (edges.includes('r')) {
    const match = matchLine(x + w, referenceLineMap.col)
    if (match !== null) {
      w = match - x
      matchedLine.col.push(match)
    }
  }
  if (edges.includes('t')) {
    const match = matchLine(y, referenceLineMap.row)
    if (match !== null) {
      h += y - match
      y = match
      matchedLine.row.push(match)
    }
  }
  if (edges.includes('b')) {
    const match = matchLine(y + h, referenceLineMap.row)
    if (match !== null) {
      h = match - y
      matchedLine.row.push(match)
    }
  }
  return { rect: { x, y, w, h }, matchedLine }
}
