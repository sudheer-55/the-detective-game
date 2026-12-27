import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { loadProgress, saveProgress, clearProgress, defaultProgress } from '../utils/storage'
import { sfx, setMusic } from '../utils/sound'

const Ctx = createContext(null)

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress)
  useEffect(() => { saveProgress(progress) }, [progress])
  useEffect(() => { document.documentElement.dataset.motion = progress.settings.animations ? 'on' : 'off' }, [progress.settings.animations])
  useEffect(() => { setMusic(progress.settings.music) }, [progress.settings.music])

  const play = useCallback((name) => { if (progress.settings.sound) sfx[name]?.() }, [progress.settings.sound])
  const setSetting = (k, v) => setProgress((p) => ({ ...p, settings: { ...p.settings, [k]: v } }))
  const reset = () => { clearProgress(); setProgress({ ...structuredClone(defaultProgress), settings: progress.settings }) }
  return <Ctx.Provider value={{ progress, setProgress, setSetting, reset, play }}>{children}</Ctx.Provider>
}
export const useGameProgress = () => useContext(Ctx)
