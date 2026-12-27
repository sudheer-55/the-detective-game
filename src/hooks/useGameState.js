import { useState } from 'react'

// Phases: story -> transition -> suspects. Suspects stay hidden until the story ends.
export function useGameState(c) {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [phase, setPhase] = useState('story')
  const [selected, setSelected] = useState(null)
  const total = c.storyScenes.length
  const next = () => (sceneIndex < total - 1 ? setSceneIndex(sceneIndex + 1) : setPhase('transition'))
  const back = () => sceneIndex > 0 && setSceneIndex(sceneIndex - 1)
  const toSuspects = () => setPhase('suspects')
  return { sceneIndex, total, phase, selected, setSelected, next, back, toSuspects, scene: c.storyScenes[sceneIndex] }
}
