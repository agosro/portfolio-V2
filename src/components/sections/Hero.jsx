import { Trans, useTranslation } from 'react-i18next'
import foto from '../../assets/images/agos.jpeg'

const STAR = 'M12 1l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z'

export function Hero() {
  const { t } = useTranslation()

  return (
    <section id="inicio" className="hero">
      <div>
        <span className="hello">{t('hero.hello')}</span>
        <h1 className="title">AI <span>Engineer</span></h1>
        <p className="lead"><Trans i18nKey="hero.lead" components={{ b: <b /> }} /></p>
        <div className="cta">
          <a className="btn deep" href="#proyectos">{t('hero.viewWork')}</a>
          <a className="btn peri" href="#contacto">{t('hero.talk')}</a>
          <span className="pill lime">{t('hero.available')}</span>
        </div>
      </div>
      <div className="orbit">
        <svg className="star" width="44" height="44" viewBox="0 0 24 24" style={{ left: '2%', top: '4%' }} aria-hidden="true"><path d={STAR} /></svg>
        <svg className="star" width="28" height="28" viewBox="0 0 24 24" style={{ right: '6%', bottom: '2%' }} aria-hidden="true"><path d={STAR} /></svg>
        <div className="ring"><img src={foto} alt="Agostina Torres" /></div>
        <span className="chip peri" style={{ left: -6, top: '38%' }}>RAG</span>
        <span className="chip lime" style={{ right: -6, top: '14%', animationDelay: '-1s' }}>LLM</span>
        <span className="chip white" style={{ right: 0, bottom: '14%', animationDelay: '-2s' }}>QA</span>
      </div>
    </section>
  )
}
