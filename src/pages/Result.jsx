import { useParams, useLocation, Navigate, Link, useNavigate } from 'react-router-dom'
import { Stamp, Search, RotateCcw, ArrowRight } from 'lucide-react'
import { getCase } from '../utils/gameEngine'
import { cases } from '../data/cases'
import Portrait from '../components/Portrait'

export default function Result() {
  const { caseId } = useParams()
  const { state } = useLocation()
  const nav = useNavigate()
  const c = getCase(caseId)
  if (!c || !state?.suspectId) return <Navigate to="/levels" replace />
  const { correct, suspectId } = state
  const culprit = c.suspects.find((s) => s.id === c.correctSuspectId)
  const cIdx = c.suspects.indexOf(culprit)
  const accused = c.suspects.find((s) => s.id === suspectId)
  const next = cases[cases.findIndex((x) => x.id === c.id) + 1]
  return (
    <main className="page result">
      <div className={`stamp ${correct ? 'ok' : 'no'}`}><Stamp size={28} /><h1>{correct ? 'Case solved' : 'Case not solved'}</h1></div>
      {correct && <p className="points">+{c.score} points (first solve)</p>}
      <section className="card culprit">
        <Portrait suspect={culprit} index={cIdx} />
        <div><p className="muted">The culprit</p><h2>{culprit.name}, {culprit.role}</h2>
          {!correct && <p className="muted">You accused {accused.name}.</p>}</div>
      </section>
      <section className="card panel"><h3>What really happened</h3><p>{c.solutionExplanation}</p></section>
      <section className="card panel"><h3>{correct ? 'What gave them away' : 'Clues you may have missed'}</h3>
        <ul>{c.clueReview.map((t) => <li key={t}>{t}</li>)}</ul></section>
      {!correct && <section className="card panel"><h3>Why {accused.name} is innocent</h3><p>{c.wrongReasons[accused.id]}</p></section>}
      <div className="row center">
        <button className="btn ghost" onClick={() => nav(`/play/${c.id}`)}><RotateCcw size={18} /> Replay case</button>
        {correct && next ? <button className="btn" onClick={() => nav(`/play/${next.id}`)}>Next case: {next.title} <ArrowRight size={18} /></button>
          : <Link className="btn" to="/levels">All cases</Link>}
        <Link className="btn ghost" to="/progress"><Search size={18} /> Progress</Link>
      </div>
    </main>
  )
}
