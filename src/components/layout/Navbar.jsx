import { useTranslation } from 'react-i18next'

const links = [
  ['#sobre', 'nav.about'],
  ['#stack', 'nav.stack'],
  ['#proyectos', 'nav.projects'],
  ['#proceso', 'nav.process'],
  ['#qa', 'nav.qa'],
  ['#contacto', 'nav.contact'],
]

export function Navbar() {
  const { t, i18n } = useTranslation()

  const changeLang = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('lang', lang)
  }

  return (
    <header className="nav wrap">
      <div className="navin box">
        <a className="brand" href="#inicio">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="11" fill="#2B524E" />
            <path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#DCE3BA" />
          </svg>
          Agostina Torres
        </a>
        <nav>
          {links.map(([href, key]) => (
            <a key={href} href={href}>{t(key)}</a>
          ))}
        </nav>
        <div className="lang" role="group" aria-label={t('nav.language')}>
          {['es', 'en'].map((lang) => (
            <button key={lang} aria-pressed={i18n.language === lang} onClick={() => changeLang(lang)}>
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
