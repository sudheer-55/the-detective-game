import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useGameProgress } from '../hooks/useGameProgress'
import ResultModal from '../components/ResultModal'

function Toggle({ label, hint, on, onChange }) {
  return (
    <label className="toggle"><span><strong>{label}</strong><em>{hint}</em></span>
      <input type="checkbox" role="switch" checked={on} onChange={(e) => onChange(e.target.checked)} /><i /></label>
  )
}
export default function Settings() {
  const { progress, setSetting, reset, play } = useGameProgress()
  const [confirm, setConfirm] = useState(false)
  const s = progress.settings
  return (
    <main className="page narrow">
      <h1>Settings</h1>
      <div className="card panel">
        <Toggle label="Sound effects" hint="Clicks, reveals and the case-solved chime." on={s.sound} onChange={(v) => { setSetting('sound', v); if (v) setTimeout(() => play('click'), 0) }} />
        <Toggle label="Background music" hint="A quiet ambient drone." on={s.music} onChange={(v) => setSetting('music', v)} />
        <Toggle label="Animations" hint="Scene fades and card effects." on={s.animations} onChange={(v) => setSetting('animations', v)} />
      </div>
      <div className="card panel"><h3>Reset progress</h3><p>Erase all scores, solved cases and achievements. Settings are kept.</p>
        <button className="btn danger" onClick={() => setConfirm(true)}>Reset game progress</button></div>
      <Link to="/" className="btn ghost">Back to home</Link>
      {confirm && <ResultModal title="Reset all progress?" text="This cannot be undone." confirmLabel="Erase progress" onCancel={() => setConfirm(false)} onConfirm={() => { reset(); setConfirm(false) }} />}
    </main>
  )
}
