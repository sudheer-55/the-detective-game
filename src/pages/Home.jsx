import { Link } from 'react-router-dom'
import { Eye, BookOpen, UserCheck } from 'lucide-react'
import SceneArt from '../components/SceneArt'
import Footer from '../components/Footer'
import { useGameProgress } from '../hooks/useGameProgress'

export default function Home() {
  const { play } = useGameProgress()
  return (
    <>
      <section className="hero">
        <SceneArt theme="manor" /><div className="scene-shade" />
        <div className="hero-copy">
          <h1>The Detective</h1>
          <p className="tagline">Every story hides a secret.</p>
          <p className="lede">Step into a mystery, follow the story as it unfolds, and name the one person who is hiding the truth.</p>
          <Link to="/levels" className="btn big" onClick={() => play('click')}>Play now</Link>
        </div>
      </section>
      <section className="section" id="how">
        <h2>How to play</h2>
        <div className="grid3">
          <div className="card info"><BookOpen /><h3>Listen to the story</h3><p>Each case unfolds scene by scene. Details are woven into the narration, so read closely.</p></div>
          <div className="card info"><Eye /><h3>Notice what does not fit</h3><p>Everyone looks suspicious. Only one account breaks under the facts you were given.</p></div>
          <div className="card info"><UserCheck /><h3>Name the culprit</h3><p>When the story ends, the suspects step forward. Choose one and make your accusation.</p></div>
        </div>
      </section>
      <section className="section narrow" id="about">
        <h2>About the game</h2>
        <p>The Detective is a collection of short, self-contained mysteries. Every case has one culprit and a fair solution, and every clue you need is in the story. Solved cases earn points and unlock the next mystery.</p>
      </section>
      <Footer />
    </>
  )
}
