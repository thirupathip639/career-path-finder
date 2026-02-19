import { NextApiRequest, NextApiResponse } from 'next'
import type { Input, Role, ApiResponse } from '../../types/api'

function normalizeInput(raw: any): Input {
  const out: Input = {}
  if (!raw) return out
  if (typeof raw.interests === 'string') out.interests = raw.interests
  if (Array.isArray(raw.skills)) out.skills = raw.skills.map((s: any) => String(s).trim()).filter(Boolean)
  else if (typeof raw.skills === 'string') out.skills = raw.skills.split(',').map((s: string) => s.trim()).filter(Boolean)
  if (raw.marks !== undefined && raw.marks !== null) out.marks = raw.marks
  if (typeof raw.location === 'string') out.location = raw.location
  return out
}

function validateInput(input: Input) {
  if (input.skills && !Array.isArray(input.skills)) return false
  if (input.interests && typeof input.interests !== 'string') return false
  if (input.location && typeof input.location !== 'string') return false
  if (input.marks && typeof input.marks !== 'string' && typeof input.marks !== 'number') return false
  return true
}

const ROLE_BANK: Role[] = [
  {
    id: 'data_scientist',
    title: 'Data Scientist',
    keywords: ['data', 'python', 'ml', 'statistics'],
    baseSalary: '4.5 LPA - 20 LPA',
    coreSkills: ['Python', 'Statistics', 'Machine Learning', 'SQL']
  },
  {
    id: 'frontend_dev',
    title: 'Frontend Developer',
    keywords: ['javascript', 'react', 'frontend', 'ui'],
    baseSalary: '3 LPA - 15 LPA',
    coreSkills: ['JavaScript', 'React', 'HTML', 'CSS']
  },
  {
    id: 'uiux_designer',
    title: 'UI/UX Designer',
    keywords: ['design', 'ux', 'ui', 'graphic'],
    baseSalary: '2.5 LPA - 12 LPA',
    coreSkills: ['Figma', 'Design Thinking', 'Prototyping']
  },
  {
    id: 'devops_engineer',
    title: 'DevOps Engineer',
    keywords: ['devops', 'cloud', 'ci/cd', 'docker'],
    baseSalary: '4 LPA - 18 LPA',
    coreSkills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD']
  },
  {
    id: 'product_manager',
    title: 'Product Manager',
    keywords: ['product', 'strategy', 'pm'],
    baseSalary: '8 LPA - 30 LPA',
    coreSkills: ['Roadmapping', 'Stakeholder Management', 'Metrics']
  }
]

import { scoreRole } from '../../lib/scoring'

export default function handler(req: NextApiRequest, res: NextApiResponse<ApiResponse | { error: string }>) {
  if (req.method !== 'POST') return res.status(405).end()
  const input = normalizeInput(req.body)
  if (!validateInput(input)) return res.status(400).json({ error: 'Invalid input' })

  const scored = ROLE_BANK.map(r => ({ ...r, score: scoreRole(input, r) }))
    .sort((a,b)=>b.score - a.score)
    .slice(0,3)

  const careers = scored.map((r) => {
    const userSkills = (input.skills || []).map((s)=>s.toLowerCase())
    const interests = (input.interests || '').toLowerCase()
    const matchedKeywords = Array.from(new Set(r.keywords.filter((k) => userSkills.includes(k) || interests.includes(k))))
    const missingSkills = r.coreSkills.filter((s) => !userSkills.includes(s.toLowerCase()))
    const maxPossible = Math.max(1, r.keywords.length) + 1 /* marks */ + 0.2 /* location */
    const confidence = Math.min(1, (r.score||0) / maxPossible)

    return {
      id: r.id,
      title: r.title,
      score: r.score,
      confidence: Number(confidence.toFixed(2)),
      matchedKeywords,
      missingSkills,
      why: `Matched keywords: ${matchedKeywords.join(', ') || 'none'}. Missing core skills: ${missingSkills.join(', ') || 'none'}.`,
      salary: r.baseSalary,
      toLearn: r.coreSkills.slice(0,3),
      roadmap: [
        `Learn ${r.coreSkills[0]} basics (4-6 weeks)`,
        `Build 2 projects using ${r.coreSkills[0]} & ${r.coreSkills[1]} (8-12 weeks)`,
        `Apply for internships / entry roles; prepare interviews (4-8 weeks)`
      ]
    }
  })

  res.status(200).json({ careers, meta: { input } })
}
