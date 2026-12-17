import { test } from 'node:test'
import assert from 'node:assert/strict'
import { snapResizeRect } from '../src/components/snap.ts'

function lineMap(cols, rows) {
  const toMap = (values) =>
    Object.fromEntries(
      values.map((v) => [v, { min: v - 5, max: v + 5, value: v }])
    )
  return { col: toMap(cols), row: toMap(rows) }
}

test('right edge snaps to reference line, width absorbs adjustment', () => {
  const { rect, matchedLine } = snapResizeRect(
    { x: 40, y: 40, w: 277, h: 90 },
    ['r'],
    lineMap([320], [])
  )
  assert.deepEqual(rect, { x: 40, y: 40, w: 280, h: 90 })
  assert.deepEqual(matchedLine.col, [320])
})

test('left edge snaps, opposite edge stays fixed', () => {
  const { rect } = snapResizeRect(
    { x: 163, y: 40, w: 100, h: 90 },
    ['l'],
    lineMap([160], [])
  )
  assert.deepEqual(rect, { x: 160, y: 40, w: 103, h: 90 })
})

test('bottom edge snaps to row line', () => {
  const { rect, matchedLine } = snapResizeRect(
    { x: 40, y: 40, w: 120, h: 137 },
    ['b'],
    lineMap([], [180])
  )
  assert.deepEqual(rect, { x: 40, y: 40, w: 120, h: 140 })
  assert.deepEqual(matchedLine.row, [180])
})

test('top edge snaps, bottom stays fixed', () => {
  const { rect } = snapResizeRect(
    { x: 40, y: 133, w: 120, h: 90 },
    ['t'],
    lineMap([], [130])
  )
  assert.deepEqual(rect, { x: 40, y: 130, w: 120, h: 93 })
})

test('corner resize snaps both edges', () => {
  const { rect, matchedLine } = snapResizeRect(
    { x: 40, y: 40, w: 278, h: 138 },
    ['b', 'r'],
    lineMap([320], [180])
  )
  assert.deepEqual(rect, { x: 40, y: 40, w: 280, h: 140 })
  assert.deepEqual(matchedLine, { row: [180], col: [320] })
})

test('no snap outside the 5px window', () => {
  const { rect, matchedLine } = snapResizeRect(
    { x: 40, y: 40, w: 260, h: 90 },
    ['r'],
    lineMap([320], [])
  )
  assert.deepEqual(rect, { x: 40, y: 40, w: 260, h: 90 })
  assert.deepEqual(matchedLine, { row: [], col: [] })
})

test('null map is a no-op', () => {
  const input = { x: 1, y: 2, w: 3, h: 4 }
  const { rect } = snapResizeRect(input, ['r', 'b'], null)
  assert.deepEqual(rect, input)
})
