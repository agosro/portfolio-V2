import { Trans, useTranslation } from 'react-i18next'

export function About() {
  const { t } = useTranslation()

  return (
    <section id="sobre" className="about">
      <div style={{ position: 'relative' }}>
        <span className="tab peri">{t('about.tab')}</span>
        <div className="box note">
          <span className="ringclip" />
          <h2>{t('about.title')}</h2>
          <p><Trans i18nKey="about.intro" components={{ b: <b /> }} /></p>
          <p>{t('about.background')}</p>
          <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="pill">Español / English</span>
            <span className="pill peri2">{t('about.talks')}</span>
          </p>
        </div>
      </div>
      <div>
        <div className="bubble">
          <span className="pill lime">{t('about.main')}</span>
          <h3>AI Engineer</h3>
          <small>RAG · LLMs · Python</small>
        </div>
        <div className="bubble teal" style={{ marginLeft: 22 }}>
          <span className="pill peri">+</span>
          <h3>Fullstack Developer</h3>
          <small style={{ color: 'var(--lime)' }}>React · APIs · SQL</small>
        </div>
        <div className="bubble peri2">
          <span className="pill">+</span>
          <h3>{t('about.analyst')}</h3>
          <small>{t('about.analystSub')}</small>
        </div>
        <div className="bubble" style={{ margin: '0 0 0 22px' }}>
          <span className="pill lime">+</span>
          <h3>QA</h3>
          <small>{t('about.qaSub')}</small>
        </div>
      </div>
    </section>
  )
}
