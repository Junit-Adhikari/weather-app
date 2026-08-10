import { NavLink } from 'react-router-dom'

export default function Navbar({ theme, onToggleTheme }) {
  const linkClass = ({ isActive }) => 'nav-link' + (isActive ? ' nav-link-active' : '')

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">⛅</span>
          <span>SkyCast</span>
        </div>
        <nav aria-label="Primary">
          <ul className="nav-list">
            <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
            <li><NavLink to="/about" className={linkClass}>About</NavLink></li>
            <li><NavLink to="/contact" className={linkClass}>Contact</NavLink></li>
          </ul>
        </nav>
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle dark and light theme"
          type="button"
        >
          {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </header>
  )
}
