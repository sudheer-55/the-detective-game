import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import LevelSelection from './pages/LevelSelection'
import StoryGame from './pages/StoryGame'
import Result from './pages/Result'
import Progress from './pages/Progress'
import Settings from './pages/Settings'

export default function App() {
  const { pathname } = useLocation()
  const immersive = pathname.startsWith('/play')
  return (
    <>
      {!immersive && <Navbar />}
      <div className="route" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<LevelSelection />} />
          <Route path="/play/:caseId" element={<StoryGame />} />
          <Route path="/result/:caseId" element={<Result />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}
