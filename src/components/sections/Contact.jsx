import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Github, Linkedin, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Recaptcha } from '../ui/Recaptcha'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error | captcha
  const [token, setToken] = useState('')
  const [attempts, setAttempts] = useState(0)
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    if (!token) {
      setStatus('captcha')
      return
    }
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
          'g-recaptcha-response': token,
        },
        PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('EmailJS', error?.status, error?.text ?? error?.message)
      setStatus('error')
    }
    setToken('')
    setAttempts((n) => n + 1)
  }

  const field = (name, type = 'text') => (
    <label className="f2">
      <span>{t(`contact.form.${name}Label`)}</span>
      <input name={name} type={type} value={form[name]} placeholder={t(`contact.form.${name}Placeholder`)} onChange={handleChange} required />
    </label>
  )

  return (
    <section id="contacto" className="box contact">
      <div>
        <h2 className="script">{t('contact.title')}</h2>
        <p>{t('contact.intro')}</p>
        <div className="links">
          <a className="btn" href="https://www.linkedin.com/in/agosro/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true" />LinkedIn</a>
          <a className="btn" href="https://github.com/agosro" target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" />GitHub</a>
        </div>
        <p><a href="mailto:agosrotorres@gmail.com" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Mail size={18} aria-hidden="true" />agosrotorres@gmail.com</a></p>
      </div>
      <form onSubmit={handleSubmit}>
        {field('name')}
        {field('email', 'email')}
        {field('subject')}
        <label className="f2">
          <span>{t('contact.form.messageLabel')}</span>
          <textarea name="message" rows={4} value={form.message} placeholder={t('contact.form.messagePlaceholder')} onChange={handleChange} required />
        </label>
        <Recaptcha onChange={setToken} resetKey={attempts} />
        <button type="submit" className="btn deep" style={{ justifySelf: 'start' }} disabled={status === 'sending'}>
          {status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
        </button>
        <p role="status">
          {status === 'success' && t('contact.form.success')}
          {status === 'error' && t('contact.form.error')}
          {status === 'captcha' && !token && t('contact.form.captcha')}
        </p>
      </form>
    </section>
  )
}
