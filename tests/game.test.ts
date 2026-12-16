import { describe, expect, it } from 'vitest'
import { drawSticks, finishRound, initialState, revealRound, startRound, stickNumbers } from '../app/utils/game'
import { betMessage } from '../app/utils/embed'

describe('game', () => {
  it('เดินครบรอบและเก็บเลขศูนย์นำหน้า', () => {
    const seq = [7, 42, 100]
    const drawn = drawSticks(startRound(initialState()), () => seq.shift()!)
    expect(drawn).toEqual({ phase: 'climax', sticks: ['07', '42', '00'] })
    const done = finishRound(revealRound(drawn))
    expect(done).toEqual({ phase: 'done', sticks: ['07', '42', '00'] })
    expect(startRound(done)).toEqual({ phase: 'shake', sticks: [] })
  })

  it('ข้ามขั้นไม่ได้', () => {
    const s = initialState()
    expect(drawSticks(s)).toBe(s)
    expect(revealRound(s)).toBe(s)
    expect(finishRound(s)).toBe(s)
  })

  it('ต่อเลข 2/3/4 ตัวจากไม้ ไม่ซ้ำ และส่งเป็นข้อความ bet ได้ครบ', () => {
    const numbers = stickNumbers(['07', '42', '15'])
    expect(numbers).toEqual(['07', '42', '15', '074', '421', '150', '0742', '4215', '1507'])
    expect(betMessage(numbers)?.placements.map(p => p.number)).toEqual(numbers)
    expect(stickNumbers(['11', '11', '11'])).toEqual(['11', '111', '1111'])
    expect(stickNumbers([])).toEqual([])
  })
})
