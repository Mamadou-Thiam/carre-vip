import { useEffect, useState } from 'react'
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'

const links = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#menu', label: 'Notre menu' },
  { href: '#contact', label: 'Contact' },
]

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onResize = () => { if (window.innerWidth > 860) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  const goTo = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a className="brand" href="#accueil" onClick={(e) => goTo(e, '#accueil')} aria-label="Carré VIP - Accueil">
          <span className="brand__mark">CV</span>
          <span className="brand__text">
            <span className="brand__name">CARRÉ VIP</span>
            <span className="brand__sub">Bar – Lounge</span>
          </span>
        </a>

        <nav id="main-nav" className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navigation principale">
          {links.map((l) => (
            <a key={l.href} className="nav__link" href={l.href} onClick={(e) => goTo(e, l.href)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn--primary nav__cta" href="#menu" onClick={(e) => goTo(e, '#menu')}>
            Consulter le menu
          </a>
        </nav>

        <div className="header__actions">
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button
            className="icon-btn header__burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="main-nav"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
