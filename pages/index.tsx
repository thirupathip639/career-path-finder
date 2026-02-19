import React, { useState, useRef } from 'react'
import type { ApiResponse, Career } from '../types/api'

export default function Home() {
  const [interests, setInterests] = useState('')
  const [skills, setSkills] = useState('')
  const [marks, setMarks] = useState('')
  const [location, setLocation] = useState('')
  const [result, setResult] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const printableRef = useRef<HTMLDivElement | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const body = { interests, skills: skills.split(',').map(s=>s.trim()).filter(Boolean), marks, location }
    try {
      const res = await fetch('/api/recommend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (!res.ok) {
        const text = await res.text()
        setError(text || `Server returned ${res.status}`)
        setResult(null)
        return
      }
      const data: ApiResponse = await res.json()
      setResult(data)
    } catch (err: any) {
      setError(err?.message || 'Network error')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  function downloadJSON(obj: any, name = 'career-results') {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${name}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function printResults() {
    window.print()
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Career Path Finder — MVP</h1>
        <p className="subtitle">Personalized career suggestions for India — quick prototype</p>
      </header>

      <main className="main">
        <section className="panel form-panel">
          <form onSubmit={handleSubmit}>
            <label>Interests (comma separated)</label>
            <input value={interests} onChange={e=>setInterests(e.target.value)} placeholder="e.g. data, AI, design" />

            <label>Skills (comma separated)</label>
            <input value={skills} onChange={e=>setSkills(e.target.value)} placeholder="e.g. python, react, figma" />

            <label>Marks / Percentage (optional)</label>
            <input value={marks} onChange={e=>setMarks(e.target.value)} placeholder="e.g. 82" />

            <label>Location (city/state)</label>
            <input value={location} onChange={e=>setLocation(e.target.value)} placeholder="e.g. Bangalore" />

            <div className="actions">
              <button type="submit" className="primary" disabled={loading}>{loading? 'Finding...' : 'Find Careers'}</button>
              <button type="button" onClick={() => { setInterests(''); setSkills(''); setMarks(''); setLocation(''); setResult(null) }}>Reset</button>
            </div>
          </form>
        </section>

        <section className="panel results-panel" ref={printableRef}>
          {error ? (
            <div className="error">{error}</div>
          ) : result ? (
            <>
              <div className="results-header">
                <h2>Recommendations</h2>
                <div>
                  <button onClick={() => downloadJSON(result, 'career-results')} className="muted">Export JSON</button>
                  <button onClick={printResults} className="muted">Print / Save PDF</button>
                </div>
              </div>

              {result.careers.map((c: Career, i: number) => (
                <article key={i} className="card">
                  <div className="card-head">
                    <h3>{c.title}</h3>
                    <div className="score">Score: {Number(c.score || 0).toFixed(2)} • Confidence: {(c.confidence*100).toFixed(0)}%</div>
                  </div>
                  <p className="why"><strong>Why:</strong> {c.why}</p>

                  <div className="meta">
                    <div><strong>Estimated salary:</strong> {c.salary}</div>
                    <div><strong>Skills to learn:</strong> {c.toLearn.join(', ')}</div>
                  </div>

                  <details>
                    <summary>Gap analysis & roadmap</summary>
                    <div className="gap">
                      <strong>Missing core skills:</strong> {c.missingSkills.length? c.missingSkills.join(', '): 'None'}
                    </div>
                    <div className="roadmap">
                      <strong>Roadmap:</strong>
                      <ol>
                        {c.roadmap.map((s: string, idx: number) => <li key={idx}>{s}</li>)}
                      </ol>
                    </div>
                  </details>

                  <div className="card-actions">
                    <button onClick={() => downloadJSON(c, `${c.id}-profile`)}>Export this career (JSON)</button>
                  </div>
                </article>
              ))}
            </>
          ) : (
            <div className="empty">Complete the form and click "Find Careers" to see suggestions.</div>
          )}
        </section>
      </main>
    </div>
  )
}
