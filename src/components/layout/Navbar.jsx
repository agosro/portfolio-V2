import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Moon, Sun } from 'lucide-react'
import { getTheme, toggleTheme } from '../../theme'

const links = [
  { labelKey: 'nav.about',    href: '#about' },
  { labelKey: 'nav.stack',    href: '#stack' },
  { labelKey: 'nav.projects', href: '#projects' },
  { labelKey: 'nav.qa',       href: '#qa' },
  { labelKey: 'nav.contact',  href: '#contact' },
]

export function Navbar() {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => getTheme())

  const currentLang = (i18n.resolvedLanguage || i18n.language || 'es').split('-')[0]
  const nextLang = currentLang === 'es' ? 'en' : 'es'
  const toggleLanguage = async () => {
    await i18n.changeLanguage(nextLang)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onThemeChange = (event) => {
      const nextTheme = event?.detail?.theme
      if (nextTheme) setTheme(nextTheme)
      else setTheme(getTheme())
    }

    window.addEventListener('themechange', onThemeChange)
    return () => window.removeEventListener('themechange', onThemeChange)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-[5vw] transition-all duration-300 overflow-visible ${
      scrolled ? 'py-3 bg-snow/80 backdrop-blur-xl shadow-md' : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="font-serif text-xl text-ink/70 tracking-tight hover:text-steel transition-colors">
          Agostina
        </a>

        {/* Links desktop */}
        <ul className="hidden md:flex items-center gap-10 list-none">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[13px] font-medium tracking-[0.08em] uppercase text-soft hover:text-ink transition-colors duration-200"
              >
                {t(l.labelKey)}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme(toggleTheme())}
            aria-label={t('nav.toggleTheme')}
            className="w-10 h-10 card-glass rounded-xl flex items-center justify-center text-ink/70 hover:text-ink hover:bg-periwinkle/20 transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('nav.toggleLanguage')}
            className="w-10 h-10 card-glass rounded-xl flex items-center justify-center text-xs font-semibold tracking-widest text-ink/70 hover:text-ink hover:bg-periwinkle/20 transition-colors"
          >
            {t(`nav.languageShort.${nextLang}`)}
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-ink text-snow text-xs font-medium px-5 py-2.5 rounded-full hover:bg-steel transition-colors duration-200"
          >
            {t('nav.hireMe')}
          </a>
        </div>

        {/* Hamburger mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-9 h-9 card-glass rounded-xl flex flex-col items-center justify-center gap-1.5 relative z-50"
          aria-label={t('nav.toggleMenu')}
        >
          <span className={`block w-4 h-px bg-ink transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`block w-4 h-px bg-ink transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-4 h-px bg-ink transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`absolute top-full left-0 right-0 md:hidden z-40 px-[5vw] transition-all duration-300 ${menuOpen ? 'opacity-100 visible mt-2' : 'opacity-0 invisible'}`}>
        <div className="max-w-[1200px] mx-auto">
          <ul className="card-glass rounded-2xl p-4 flex flex-col gap-1 list-none bg-snow/95 backdrop-blur-xl">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-medium text-soft hover:text-ink px-3 py-2.5 rounded-xl hover:bg-periwinkle/20 transition-all"
              >
                {t(l.labelKey)}
              </a>
            </li>
          ))}
          <li className="mt-2 pt-2 border-t border-periwinkle/30">
            <button
              type="button"
              onClick={() => {
                setTheme(toggleTheme())
                setMenuOpen(false)
              }}
              className="w-full flex items-center justify-center gap-2 text-center text-xs font-medium py-2.5 rounded-xl hover:bg-periwinkle/20 transition-colors"
              aria-label={t('nav.toggleTheme')}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              {t('nav.toggleTheme')}
            </button>
          </li>
          <li className="mt-2 pt-2 border-t border-periwinkle/30">
            <button
              type="button"
              onClick={async () => {
                await toggleLanguage()
                setMenuOpen(false)
              }}
              className="w-full text-center text-xs font-medium py-2.5 rounded-xl hover:bg-periwinkle/20 transition-colors"
              aria-label={t('nav.toggleLanguage')}
            >
              {t('nav.toggleLanguage')}: {t(`nav.languageShort.${nextLang}`)}
            </button>
          </li>
          <li className="mt-2 pt-2 border-t border-periwinkle/30">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center text-xs font-medium bg-ink text-snow py-2.5 rounded-xl hover:bg-steel transition-colors"
            >
              {t('nav.hireMe')}
            </a>
          </li>
        </ul>
        </div>
      </div>
    </nav>
  )
}