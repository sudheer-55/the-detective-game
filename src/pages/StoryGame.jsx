import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { getCase, isUnlocked, judge, applyResult } from '../utils/gameEngine'
import { cases } from '../data/cases'
import { useGameState } from '../hooks/useGameState'
import { useGameProgress } from '../hooks/useGameProgress'
import StoryScene from '../components/StoryScene'
import ProgressBar from '../components/ProgressBar'
import SuspectSelection from './SuspectSelection'
import SceneArt from '../components/SceneArt'
import WordReveal from '../components/WordReveal'

export default function StoryGame() {
  const { caseId } = useParams()
  const c = getCase(caseId)
  if (!c) return <main className="page"><p className="empty">That case file does not exist.</p></main>
  const idx = cases.findIndex((x) => x.id === c.id)
  return <Game key={c.id} c={c} locked={false} idx={idx} />
}

function Game({ c, idx }) {
  const nav = useNavigate()
  const { progress, setProgress, play } = useGameProgress()
  const g = useGameState(c)
  if (!isUnlocked(progress, idx)) return <Navigate to="/levels" replace />

  const submit = () => {
    const verdict = judge(c, g.selected)
    setProgress((p) => applyResult(p, c, verdict))
    play(verdict.correct ? 'win' : 'lose')
    nav(`/result/${c.id}`, { state: { suspectId: g.selected, correct: verdict.correct }, replace: true })
  }

  if (g.phase === 'suspects') return <SuspectSelection c={c} selected={g.selected} onSelect={g.setSelected} onSubmit={submit} />

  if (g.phase === 'transition') return (
    <main className="stage">
      <SceneArt theme="night" />
      <div className="transition" key="t"><p><WordReveal text="The story is clear. But someone is hiding the truth..." step={0.6} /></p>
        <button className="btn big reveal-btn" onClick={() => { play('next'); g.toSuspects() }}>Meet the suspects</button></div>
    </main>
  )

  return (
    <main className="stage">
      <StoryScene scene={g.scene} />
      <div className="story-top"><span>{c.title}</span><button className="icon-btn" aria-label="Leave case" onClick={() => nav('/levels')}><X size={20} /></button></div>
      <div className="story-bottom">
        <ProgressBar current={g.sceneIndex} total={g.total} />
        <div className="row">
          <button className="btn ghost" onClick={() => { play('click'); g.back() }} disabled={g.sceneIndex === 0}><ArrowLeft size={18} /> Back</button>
          <button className="btn" onClick={() => { play('next'); g.next() }}>{g.sceneIndex === g.total - 1 ? 'Finish story' : 'Next'} <ArrowRight size={18} /></button>
        </div>
      </div>
    </main>
  )
}
