import { useEffect, useState } from 'react'
import Menu from './components/Menu'
import BackToTop from './components/BackToTop'

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('cv-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('cv-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="app">
      <main>
        <Menu theme={theme} onToggleTheme={toggleTheme} />
      </main>
      <BackToTop />
    </div>
  )
}
