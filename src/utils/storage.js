const KEY = 'the-detective:v1'
export const defaultProgress = {
  results: {}, // caseId -> { solved, best, attempts }
  correct: 0,
  incorrect: 0,
  score: 0,
  settings: { sound: true, music: false, animations: true },
}
export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return structuredClone(defaultProgress)
    const p = JSON.parse(raw)
    return { ...defaultProgress, ...p, settings: { ...defaultProgress.settings, ...(p.settings || {}) } }
  } catch {
    return structuredClone(defaultProgress)
  }
}
export function saveProgress(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)) } catch { /* storage may be unavailable */ }
}
export function clearProgress() {
  try { localStorage.removeItem(KEY) } catch { /* ignore */ }
}
