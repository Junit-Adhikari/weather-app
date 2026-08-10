import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'

export default function App() {
  const [theme, setTheme] = useLocalStorage('skycast-theme', 'light')

  // Reflect the persisted theme preference on the root element.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} SkyCast. Weather data via Open-Meteo.</p>
      </footer>
    </div>
  )
}

function NotFound() {
  return (
    <main className="page">
      <h1>404 — Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
    </main>
  )
}
