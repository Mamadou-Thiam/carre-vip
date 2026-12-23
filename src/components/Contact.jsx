import { FiPhone, FiMapPin, FiGlobe, FiClock } from 'react-icons/fi'
import { FaWhatsapp, FaTiktok, FaInstagram, FaFacebookF, FaSnapchatGhost, FaYoutube } from 'react-icons/fa'

const socials = [
  { label: 'TikTok', href: 'https://www.tiktok.com/', icon: FaTiktok },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: FaInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FaFacebookF },
  { label: 'Snapchat', href: 'https://www.snapchat.com/', icon: FaSnapchatGhost },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: FaYoutube },
]

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-label="Contact et localisation">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            <span>Nous trouver</span>
            <span className="eyebrow__line" />
          </p>
          <h2 className="section-title">Contact & <span className="text-gold">Localisation</span></h2>
          <p className="section-lead">
            Retrouvez-nous aux Almadies pour une expérience lounge inoubliable.
            Réservez ou passez nous voir.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-card">
            <p className="contact-card__overline">Restaurant</p>
            <h3 className="contact-card__name">CARRÉ VIP <span className="text-gold">BAR – LOUNGE</span></h3>

            <ul className="contact-list">
              <li className="contact-list__item">
                <span className="contact-list__icon"><FiMapPin /></span>
                <div>
                  <span className="contact-list__label">Adresse</span>
                  <p className="contact-list__value">Route des Almadies, en face de Grain d'Or,<br />Dakar, Sénégal</p>
                </div>
              </li>
              <li className="contact-list__item">
                <span className="contact-list__icon"><FiPhone /></span>
                <div>
                  <span className="contact-list__label">Téléphone</span>
                  <p className="contact-list__value">
                    <a className="contact-link" href="tel:+221789008888">+221 78 900 88 88</a>
                  </p>
                </div>
              </li>
              <li className="contact-list__item">
                <span className="contact-list__icon"><FiGlobe /></span>
                <div>
                  <span className="contact-list__label">Site web</span>
                  <p className="contact-list__value">
                    <a className="contact-link" href="https://www.carrevipsn.com" target="_blank" rel="noreferrer noopener">www.carrevipsn.com</a>
                  </p>
                </div>
              </li>
              <li className="contact-list__item">
                <span className="contact-list__icon"><FiClock /></span>
                <div>
                  <span className="contact-list__label">Ambiance</span>
                  <p className="contact-list__value">Bar – Lounge · Restaurant</p>
                </div>
              </li>
            </ul>

            <div className="contact-actions">
              <a className="btn btn--primary" href="tel:+221789008888">
                <FiPhone aria-hidden="true" />
                <span>Appeler</span>
              </a>
              <a className="btn btn--whatsapp" href="https://wa.me/221789008888" target="_blank" rel="noreferrer noopener">
                <FaWhatsapp aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a className="btn btn--ghost" href="https://www.google.com/maps/search/?api=1&query=Route+des+Almadies+en+face+de+Grain+d%27Or+Dakar" target="_blank" rel="noreferrer noopener">
                <FiMapPin aria-hidden="true" />
                <span>Itinéraire</span>
              </a>
            </div>

            <div className="contact-socials">
              <p className="contact-socials__label">Suivez-nous</p>
              <div className="contact-socials__row">
                {socials.map((s) => {
                  const Icon = s.icon
                  return (
                    <a
                      key={s.label}
                      className="social-btn"
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Carré VIP sur ${s.label}`}
                      title={s.label}
                    >
                      <Icon />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="contact-visual">
            <div className="contact-visual__frame">
              <img src="/assets/brand-lounge.jpg" alt="Ambiance lounge du Carré VIP" className="contact-visual__img" loading="lazy" />
              <div className="contact-visual__overlay" />
              <div className="contact-visual__badge">
                <span className="contact-visual__badge-top">Carré VIP</span>
                <span className="contact-visual__badge-main">L'expérience du plaisir</span>
                <span className="contact-visual__badge-sub">Almadies · Dakar</span>
              </div>
            </div>
            <div className="contact-mini">
              <div className="contact-mini__card">
                <img src="/assets/brand-restaurant.jpg" alt="Restaurant Carré VIP" loading="lazy" />
                <span>Restaurant</span>
              </div>
              <div className="contact-mini__card">
                <img src="/assets/brand-contact.jpg" alt="Ambiance Carré VIP" loading="lazy" />
                <span>Bar & Lounge</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
