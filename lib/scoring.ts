import type { Input } from '../types/api'

export function scoreRole(input: Input, role: { keywords: string[] }) {
  let score = 0
  const skills = (input.skills || []).map((s) => String(s).toLowerCase())
  const interests = (input.interests || '').toLowerCase()

  for (const k of role.keywords) {
    if (skills.includes(k)) score += 1
    if (interests.includes(k)) score += 0.8
  }

  if (input.marks) {
    const m = parseFloat(String(input.marks))
    if (!Number.isNaN(m)) {
      if (m >= 85) score += 1
      else if (m >= 70) score += 0.5
    }
  }

  if (input.location && /mumbai|bangalore|delhi|hyderabad|pune/i.test(input.location)) {
    score += 0.2
  }

  return score
}
