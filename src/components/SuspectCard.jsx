import { Check } from 'lucide-react'
import Portrait from './Portrait'
export default function SuspectCard({ suspect, index, selected, onSelect }) {
  return (
    <button className={`card suspect ${selected ? 'selected' : ''}`} onClick={() => onSelect(suspect.id)} aria-pressed={selected}>
      <Portrait suspect={suspect} index={index} />
      {selected && <span className="check"><Check size={18} /></span>}
      <span className="s-body"><strong>{suspect.name}</strong><em>{suspect.role}</em><span>{suspect.description}</span></span>
    </button>
  )
}
