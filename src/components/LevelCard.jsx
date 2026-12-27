import { Lock, Check, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import SceneArt from './SceneArt'
import { useGameProgress } from '../hooks/useGameProgress'

const labels = { new: 'Play', retry: 'Continue', completed: 'Replay' }
export default function LevelCard({ c, index, locked, status }) {
  const go = useNavigate()
  const { play } = useGameProgress()
  return (
    <article className={`card level ${locked ? 'locked' : ''}`}>
      <div className="thumb"><SceneArt theme={c.theme} />{locked && <div className="lock"><Lock size={28} /></div>}
        {status === 'completed' && <div className="badge"><Check size={14} /> Solved</div>}</div>
      <div className="level-body">
        <p className="muted">Level {index + 1}</p>
        <h3>{c.title}</h3>
        <p className="blurb">{c.blurb}</p>
        <p className="meta"><span className={`diff ${c.difficulty.toLowerCase()}`}>{c.difficulty}</span><span><Users size={14} /> {c.suspects.length} suspects</span></p>
        <button className="btn" disabled={locked} onClick={() => { play('click'); go(`/play/${c.id}`) }}>
          {locked ? 'Solve the previous case to unlock' : labels[status]}
        </button>
      </div>
    </article>
  )
}
