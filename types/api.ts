export type Input = {
  interests?: string
  skills?: string[]
  marks?: string | number
  location?: string
}

export interface Role {
  id: string
  title: string
  keywords: string[]
  baseSalary: string
  coreSkills: string[]
}

export interface Career {
  id: string
  title: string
  score: number
  confidence: number
  matchedKeywords: string[]
  missingSkills: string[]
  why: string
  salary: string
  toLearn: string[]
  roadmap: string[]
}

export interface ApiResponse {
  careers: Career[]
  meta: { input: Input }
}
