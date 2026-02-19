import { describe, it, expect } from 'vitest'

import { scoreRole } from '../lib/scoring'

describe('scoreRole (ts)', () => {
  it('gives higher score for matching skills and interests', () => {
    const role = { keywords: ['data','python','ml'] }
    const input = { skills: ['python'], interests: 'data', marks: '90', location: 'Bangalore' }
    const s = scoreRole(input, role)
    expect(typeof s).toBe('number')
    expect(s).toBeGreaterThan(0)
  })

  it('returns zero for empty input', () => {
    const role = { keywords: ['data','python'] }
    const input = { skills: [], interests: '', marks: '40', location: '' }
    const s = scoreRole(input, role)
    expect(s).toBe(0)
  })
})
