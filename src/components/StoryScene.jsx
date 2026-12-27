import SceneArt from './SceneArt'
import WordReveal from './WordReveal'
export default function StoryScene({ scene }) {
  return (
    <div className="scene" key={scene.id}>
      <SceneArt theme={scene.theme} />
      <div className="narration-wrap">
        <p className="narration"><WordReveal text={scene.narration} /></p>
      </div>
    </div>
  )
}
