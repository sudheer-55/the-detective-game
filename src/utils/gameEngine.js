import { cases } from '../data/cases'

export const getCase = (id) => cases.find((c) => String(c.id) === String(id))

export function isUnlocked(progress, index) {
  if (index === 0) return true
  const prev = cases[index - 1]
  return !!progress.results[prev.id]?.solved
}

export function getStatus(progress, c) {
  const r = progress.results[c.id]
  if (r?.solved) return 'completed'
  if (r) return 'retry'
  return 'new'
}

// The only place an accusation is judged: validated against case data.
export function judge(c, suspectId) {
  const correct = suspectId === c.correctSuspectId
  return {
    correct,
    points: correct ? c.score : 0,
    culprit: c.suspects.find((s) => s.id === c.correctSuspectId),
    accused: c.suspects.find((s) => s.id === suspectId),
  }
}

export function applyResult(progress, c, verdict) {
  const prev = progress.results[c.id] || { solved: false, best: 0, attempts: 0 }
  const gained = verdict.correct && !prev.solved ? verdict.points : 0
  return {
    ...progress,
    correct: progress.correct + (verdict.correct ? 1 : 0),
    incorrect: progress.incorrect + (verdict.correct ? 0 : 1),
    score: progress.score + gained,
    results: {
      ...progress.results,
      [c.id]: {
        solved: prev.solved || verdict.correct,
        best: Math.max(prev.best, gained),
        attempts: prev.attempts + 1,
      },
    },
  }
}

export function accuracy(p) {
  const total = p.correct + p.incorrect
  return total ? Math.round((p.correct / total) * 100) : 0
}

export function achievements(p) {
  const solved = Object.values(p.results).filter((r) => r.solved).length
  return [
    { id: 'first', title: 'First Case', text: 'Solve your first mystery.', earned: solved >= 1 },
    { id: 'three', title: 'Sharp Eye', text: 'Solve three cases.', earned: solved >= 3 },
    { id: 'clean', title: 'Clean Record', text: 'Solve two cases without a wrong accusation.', earned: p.incorrect === 0 && solved >= 2 },
    { id: 'all', title: 'Master Detective', text: 'Solve every available case.', earned: solved >= cases.length },
  ]
}
