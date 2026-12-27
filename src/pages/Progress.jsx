import { Link } from 'react-router-dom'
import { Trophy, Lock, Check } from 'lucide-react'
import { cases } from '../data/cases'
import { useGameProgress } from '../hooks/useGameProgress'
import { accuracy, achievements, isUnlocked } from '../utils/gameEngine'

export default function Progress() {
  const { progress: p } = useGameProgress()
  const solved = Object.values(p.results).filter((r) => r.solved).length
  const unlocked = cases.filter((_, i) => isUnlocked(p, i)).length
  const stats = [['Cases completed', solved], ['Correct accusations', p.correct], ['Incorrect accusations', p.incorrect], ['Total score', p.score], ['Accuracy', `${accuracy(p)}%`], ['Levels unlocked', `${unlocked} of ${cases.length}`]]
  return (
    <main className="page">
      <h1>Your case record</h1>
      <div className="grid3">{stats.map(([k, v]) => <div className="card stat" key={k}><strong>{v}</strong><span>{k}</span></div>)}</div>
      <h2>Achievements</h2>
      <div className="grid2">{achievements(p).map((a) => (
        <div key={a.id} className={`card ach ${a.earned ? 'earned' : ''}`}>{a.earned ? <Trophy /> : <Lock />}<div><h3>{a.title}</h3><p>{a.text}</p></div></div>))}</div>
      <h2>Cases</h2>
      <ul className="case-list">{cases.map((c, i) => (
        <li key={c.id}><span>{c.title}</span><span className="muted">{!isUnlocked(p, i) ? 'Locked' : p.results[c.id]?.solved ? <><Check size={14} /> Solved</> : p.results[c.id] ? 'Not solved yet' : 'Not played'}</span></li>))}</ul>
      {solved === 0 && <p className="empty">No cases solved yet. <Link to="/levels">Open the first case</Link>.</p>}
    </main>
  )
}
