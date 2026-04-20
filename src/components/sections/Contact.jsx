import { SectionHeader } from '../ui/SectionHeader'
import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { MapPin, Linkedin, Github, Mail } from 'lucide-react'
import catImageLight from '../../assets/images/kitty.png'
import catImageDark from '../../assets/images/kitty2.png'
import { useTranslation } from 'react-i18next'
import { getTheme } from '../../theme'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [theme, setThemeState] = useState(() => getTheme())

  useEffect(() => {
    const handler = (event) => {
      const nextTheme = event?.detail?.theme
      setThemeState(nextTheme || getTheme())
    }
    window.addEventListener('themechange', handler)
    return () => window.removeEventListener('themechange', handler)
  }, [])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name:    form.name,
          email:   form.email,
          title:   form.subject,
          message: form.message,
        },
        PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const inputClass = "field-glass rounded-xl px-4 py-3 text-sm font-light text-ink placeholder:text-soft/50 outline-none focus:border-periwinkle transition-all w-full"

  return (
    <section id="contact" className="py-24 px-[5vw] max-w-[1200px] mx-auto relative" data-reveal>
      <SectionHeader label={t('contact.label')} title={t('contact.title')} />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-16 mt-12">

        {/* Info */}
        <div>
          <p className="text-soft font-light text-sm leading-relaxed mb-8">
            {t('contact.intro')}
          </p>
          <div className="flex flex-col gap-4 mb-6">
            {[
              { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/agosro/'},
              { icon: Github, label: 'GitHub', href: 'https://github.com/agosro' },
              { icon: Mail, label: 'agosrotorres@gmail.com', href: 'mailto:agosrotorres@gmail.com' },
              { icon: MapPin, label: 'Córdoba, Argentina', href: '#' },
            ].map(s => (
              <a key={s.label} href={s.href} target={s.target || '_blank'}  className="flex items-center gap-3 text-soft hover:text-ink transition-colors text-sm">
                <span className="w-8 h-8 card-glass rounded-lg flex items-center justify-center text-steel flex-shrink-0">
                  <s.icon className="w-4 h-4" />
                </span>
                {s.label}
              </a>
            ))}
          </div>
          <div className="card-glass card-freelance no-glow rounded-2xl p-6">
            <h3 className="text-ink font-bold text-base tracking-tight mb-2">{t('contact.freelanceTitle')}</h3>
            <p className="text-soft font-light text-sm leading-relaxed">
              {t('contact.freelanceBody')}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-medium tracking-widest uppercase text-steel">{t('contact.form.nameLabel')}</label>
              <input name="name" placeholder={t('contact.form.namePlaceholder')} onChange={handleChange} required className={inputClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-medium tracking-widest uppercase text-steel">{t('contact.form.emailLabel')}</label>
              <input name="email" type="email" placeholder={t('contact.form.emailPlaceholder')} onChange={handleChange} required className={inputClass} />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-medium tracking-widest uppercase text-steel">{t('contact.form.subjectLabel')}</label>
            <input name="subject" placeholder={t('contact.form.subjectPlaceholder')} onChange={handleChange} required className={inputClass} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-medium tracking-widest uppercase text-steel">{t('contact.form.messageLabel')}</label>
            <textarea name="message" rows={5} placeholder={t('contact.form.messagePlaceholder')} onChange={handleChange} required className={`${inputClass} resize-none`} />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full sm:w-auto sm:self-start bg-periwinkle text-snow text-sm font-medium px-8 py-3 rounded-full hover:brightness-110 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
          </button>
          {status === 'success' && (
            <p className="text-sm text-green-600 font-medium">{t('contact.form.success')}</p>
          )}
          {status === 'error' && (
            <p className="text-sm text-red-500 font-medium">{t('contact.form.error')}</p>
          )}
        </form>

      </div>

      {/* Cat mascot */}
      <div className="hidden lg:block absolute -bottom-8 -right-60 w-100 h-100">
        <img
          src={theme === 'dark' ? catImageDark : catImageLight}
          alt={t('contact.altAvailable')}
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </div>
    </section>
  )
}