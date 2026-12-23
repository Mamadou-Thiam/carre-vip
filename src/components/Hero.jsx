export default function Hero() {
  const scrollToMenu = (e) => {
    e.preventDefault()
    const el = document.querySelector('#menu')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="accueil" aria-label="Accueil">
      <div className="hero__bg" aria-hidden="true">
        <img src="/assets/brand-hero.jpg" alt="" className="hero__bg-img" fetchPriority="high" />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <p className="eyebrow hero__eyebrow">
          <span className="eyebrow__line" />
          <span>Dakar · Almadies</span>
          <span className="eyebrow__line" />
        </p>
        <p className="hero__kicker">Bar – Lounge</p>
        <h1 className="hero__title">
          <span className="hero__title-main">CARRÉ VIP</span>
        </h1>
        <p className="hero__tagline">« L'élégance du goût, l'expérience du plaisir. »</p>
        <p className="hero__subtitle">
          Une adresse lounge haut de gamme aux Almadies, où la cuisine généreuse,
          les cocktails signature et une ambiance raffinée se rencontrent.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#menu" onClick={scrollToMenu}>
            Découvrir notre menu
          </a>
          <a className="btn btn--ghost" href="#contact" onClick={(e) => {
            e.preventDefault()
            const el = document.querySelector('#contact')
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
          }}>
            Nous trouver
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-num">10</span>
            <span className="hero__stat-label">Catégories</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num">Fait</span>
            <span className="hero__stat-label">Maison</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-num">VIP</span>
            <span className="hero__stat-label">Expérience</span>
          </div>
        </div>
      </div>

      <a className="hero__scroll" href="#menu" onClick={scrollToMenu} aria-label="Défiler vers le menu">
        <span className="hero__scroll-line" />
        <span>Défiler</span>
      </a>
    </section>
  )
}
