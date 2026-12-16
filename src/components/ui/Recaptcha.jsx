import { useEffect, useRef } from 'react'

// Clave del sitio (pública). La clave secreta va solo en la plantilla de EmailJS.
const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY
const SCRIPT_ID = 'recaptcha-api'

export function Recaptcha({ onChange, resetKey }) {
  const box = useRef(null)
  const widget = useRef(null)

  useEffect(() => {
    if (!SITE_KEY) return
    const render = () => {
      window.grecaptcha.ready(() => {
        if (widget.current !== null || !box.current) return
        widget.current = window.grecaptcha.render(box.current, {
          sitekey: SITE_KEY,
          callback: onChange,
          'expired-callback': () => onChange(''),
        })
      })
    }

    let script = document.getElementById(SCRIPT_ID)
    if (window.grecaptcha?.render) return render()
    if (!script) {
      script = document.createElement('script')
      script.id = SCRIPT_ID
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit'
      script.async = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', render)
    return () => script.removeEventListener('load', render)
  }, [onChange])

  // Cada token sirve para un solo envío: se reinicia después de cada intento.
  useEffect(() => {
    if (resetKey && widget.current !== null) window.grecaptcha.reset(widget.current)
  }, [resetKey])

  return <div ref={box} style={{ minHeight: 78 }} />
}
