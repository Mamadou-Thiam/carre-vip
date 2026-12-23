import { useMemo, useState } from 'react'
import { FiSearch, FiX, FiSun, FiMoon } from 'react-icons/fi'
import { CATEGORIES, MENU_ITEMS, formatPrice } from '../data/menu'

const CATEGORY_IMAGES = {
  entrees: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&h=600&q=75',
  viandes: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&h=600&q=75',
  poulets: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&h=600&q=75',
  'good-food': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&h=600&q=75',
  plats: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&h=600&q=75',
  pizzas: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&h=600&q=75',
  poissons: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&h=600&q=75',
  desserts: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&h=600&q=75',
  'cocktails-alcool': 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&h=600&q=75',
  'cocktails-sans-alcool': 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=800&h=600&q=75',
}

const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export default function Menu({ theme, onToggleTheme }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('all')

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return MENU_ITEMS.filter((item) => {
      const matchCat = active === 'all' || item.category === active
      const hay = normalize(item.name + ' ' + (item.description || ''))
      const matchQuery = !q || hay.includes(q)
      return matchCat && matchQuery
    })
  }, [query, active])

  const grouped = useMemo(() => {
    const map = new Map()
    for (const cat of CATEGORIES) {
      const items = filtered.filter((i) => i.category === cat.id)
      if (items.length) map.set(cat.id, { ...cat, items })
    }
    return Array.from(map.values())
  }, [filtered])

  const activeLabel = active === 'all' ? null : CATEGORIES.find((c) => c.id === active)?.label

  const handleCategoryClick = (id) => {
    setActive((prev) => (prev === id ? 'all' : id))
    // On mobile, nudge toward results
    const el = document.getElementById('menu-results')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section className="section menu-section" id="menu" aria-label="Notre menu">
      <div className="container">
        <div className="menu-top">
          <div className="menu-top__brand">
          <span className="brand__mark brand__mark--logo">
            <img src="/assets/brand-lounge.jpg" alt="Logo Carré VIP" className="brand__logo-img" />
          </span>
            <div>
              <p className="menu-top__name">CARRÉ VIP</p>
              <p className="menu-top__sub">Bar – Lounge · Dakar</p>
            </div>
          </div>
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        <div className="section-head section-head--center">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            <span>La carte</span>
            <span className="eyebrow__line" />
          </p>
          <h1 className="section-title">Notre <span className="text-gold">Menu</span></h1>
          <p className="section-lead">
            Découvrez nos plats, desserts et cocktails.
          </p>
        </div>

        {/* Category cards */}
        <div className="cat-cards" aria-label="Catégories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`cat-card ${active === cat.id ? 'cat-card--active' : ''}`}
              onClick={() => handleCategoryClick(cat.id)}
              aria-pressed={active === cat.id}
              aria-label={`Filtrer: ${cat.label}`}
            >
              <img src={CATEGORY_IMAGES[cat.id]} alt="" className="cat-card__img" loading="lazy" />
              <div className="cat-card__overlay" />
              <span className="cat-card__label">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Search + filters */}
        <div className="menu-toolbar" id="menu-results">
          <div className="search">
            <FiSearch className="search__icon" aria-hidden="true" />
            <input
              type="search"
              className="search__input"
              placeholder="Rechercher un plat, un cocktail, un ingrédient..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Rechercher dans le menu"
            />
            {query && (
              <button className="search__clear" onClick={() => setQuery('')} aria-label="Effacer la recherche">
                <FiX />
              </button>
            )}
          </div>

          <div className="filters" aria-label="Filtres par catégorie">
            <button
              className={`filter-pill ${active === 'all' ? 'filter-pill--active' : ''}`}
              onClick={() => setActive('all')}
            >
              Tout
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`filter-pill ${active === cat.id ? 'filter-pill--active' : ''}`}
                onClick={() => setActive(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active filter summary */}
        <div className="menu-summary">
          <p className="menu-summary__count">
            <span className="menu-summary__num">{filtered.length}</span>{' '}
            {filtered.length > 1 ? 'résultats' : 'résultat'}
            {activeLabel && <span className="menu-summary__in"> dans <span className="text-gold">{activeLabel}</span></span>}
            {query.trim() && <span className="menu-summary__in"> pour « <span className="text-gold">{query.trim()}</span> »</span>}
          </p>
          {(active !== 'all' || query.trim()) && (
            <button className="menu-summary__reset" onClick={() => { setActive('all'); setQuery('') }}>
              Réinitialiser
            </button>
          )}
        </div>

        {/* Results */}
        {grouped.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">🍽️</div>
            <h3 className="empty-state__title">Aucun résultat trouvé</h3>
            <p className="empty-state__text">
              Nous n'avons pas trouvé de plat correspondant à votre recherche.
              Essayez un autre mot-clé ou explorez une autre catégorie.
            </p>
            <button className="btn btn--primary" onClick={() => { setActive('all'); setQuery('') }}>
              Voir tout le menu
            </button>
          </div>
        ) : (
          <div className="menu-groups">
            {grouped.map((group) => (
              <div className="menu-group" key={group.id} id={`cat-${group.id}`}>
                <div className="menu-group__head">
                  <div>
                    <p className="menu-group__eyebrow">Carré VIP</p>
                    <h3 className="menu-group__title">{group.label}</h3>
                  </div>
                  <span className="menu-group__count">{group.items.length} {group.items.length > 1 ? 'choix' : 'choix'}</span>
                </div>
                <div className="menu-list">
                  {group.items.map((item) => (
                    <article className="menu-list-item" key={item.id}>
                      <div className="menu-list-item__main">
                        <div className="menu-list-item__top">
                          <h4 className="menu-list-item__name">{item.name}</h4>
                          <span className="menu-list-item__dots" aria-hidden="true"></span>
                          <span className="menu-list-item__price">{formatPrice(item)}</span>
                        </div>
                        {item.description && (
                          <p className="menu-list-item__desc">{item.description}</p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
