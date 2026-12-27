import SuspectCard from '../components/SuspectCard'
import { useGameProgress } from '../hooks/useGameProgress'

export default function SuspectSelection({ c, selected, onSelect, onSubmit }) {
  const { play } = useGameProgress()
  return (
    <main className="page suspects-page">
      <h1>Who is hiding the truth?</h1>
      <p className="muted lead">Choose one person.</p>
      <div className="suspect-grid">
        {c.suspects.map((s, i) => <SuspectCard key={s.id} suspect={s} index={i} selected={selected === s.id} onSelect={(id) => { play('select'); onSelect(id) }} />)}
      </div>
      <div className="submit-bar">
        <button className="btn big" disabled={!selected} onClick={onSubmit}>Submit accusation</button>
        {!selected && <p className="muted">Select a suspect to continue.</p>}
      </div>
    </main>
  )
}
