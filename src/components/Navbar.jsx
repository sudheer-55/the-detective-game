import { NavLink, Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useGameProgress } from '../hooks/useGameProgress'

export default function Navbar() {
  const { play } = useGameProgress()
  return (
    <header className="nav">
      <Link to="/" className="brand" onClick={() => play('click')}><Search size={20} strokeWidth={1.6} /> The Detective</Link>
      <nav aria-label="Main">
        <NavLink to="/levels">Cases</NavLink>
        <NavLink to="/progress">Progress</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
    </header>
  )
}
