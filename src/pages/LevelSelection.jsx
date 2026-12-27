import { cases } from '../data/cases'
import LevelCard from '../components/LevelCard'
import { useGameProgress } from '../hooks/useGameProgress'
import { isUnlocked, getStatus } from '../utils/gameEngine'

export default function LevelSelection() {
  const { progress } = useGameProgress()
  return (
    <main className="page">
      <h1>Choose a case</h1>
      <p className="muted lead">Solve a case to unlock the next one.</p>
      {cases.length === 0 ? <p className="empty">No cases yet. Add one in src/data/cases.js.</p> : (
        <div className="grid3">
          {cases.map((c, i) => <LevelCard key={c.id} c={c} index={i} locked={!isUnlocked(progress, i)} status={getStatus(progress, c)} />)}
        </div>
      )}
    </main>
  )
}
