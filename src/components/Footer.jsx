import { FaTiktok, FaInstagram, FaFacebookF, FaSnapchatGhost, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { FiPhone, FiMapPin } from 'react-icons/fi'

const socials = [
  { label: 'TikTok', href: 'https://www.tiktok.com/', icon: FaTiktok },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: FaInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FaFacebookF },
  { label: 'Snapchat', href: 'https://www.snapchat.com/', icon: FaSnapchatGhost },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: FaYoutube },
]

export default function Footer() {
  const goTo = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="brand__mark">CV</span>
            <div>
              <p className="footer__name">CARRÉ VIP</p>
              <p className="footer__sub">Bar – Lounge</p>
            </div>
          </div>
          <p className="footer__tagline">L'élégance du goût, l'expérience du plaisir.</p>
          <div className="footer__socials">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a key={s.label} className="social-btn social-btn--sm" href={s.href} target="_blank" rel="noreferrer noopener" aria-label={`Carré VIP sur ${s.label}`} title={s.label}>
                  <Icon />
                </a>
              )
            })}
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Navigation</h4>
          <ul className="footer__links">
            <li><a href="#menu" onClick={(e) => goTo(e, '#menu')}>Notre menu</a></li>
            <li><a href="#contact" onClick={(e) => goTo(e, '#contact')}>Contact</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Contact</h4>
          <ul className="footer__contact">
            <li>
              <FiMapPin className="footer__contact-icon" aria-hidden="true" />
              <span>Route des Almadies, en face de Grain d'Or, Dakar</span>
            </li>
            <li>
              <FiPhone className="footer__contact-icon" aria-hidden="true" />
              <a href="tel:+221789008888">+221 78 900 88 88</a>
            </li>
            <li>
              <FaWhatsapp className="footer__contact-icon" aria-hidden="true" />
              <a href="https://wa.me/221789008888" target="_blank" rel="noreferrer noopener">WhatsApp</a>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Horaires & Ambiance</h4>
          <p className="footer__note">Restaurant · Bar · Lounge</p>
          <p className="footer__note">Almadies, Dakar</p>
          <p className="footer__bon">Bon appétit !</p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© 2026 CARRÉ VIP BAR – LOUNGE. Tous droits réservés.</p>
          <p className="footer__bottom-right">Menu digital</p>
        </div>
      </div>
    </footer>
  )
}
