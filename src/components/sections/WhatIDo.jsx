import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

const flow = ['understand', 'design', 'build', 'test', 'deliver']
const agents = ['research', 'design', 'code', 'review']

export function WhatIDo() {
  const { t } = useTranslation()

  return (
    <section className="box case">
      <div>
        <span className="pill lime">{t('whatIDo.label')}</span>
        <h2 style={{ marginTop: 12 }}>{t('whatIDo.title')}</h2>
        <p>{t('whatIDo.body')}</p>
        <div className="flow">
          {flow.map((step, i) => (
            <Fragment key={step}>
              {i > 0 && '→'}
              <span className={`pill ${step === 'deliver' ? 'peri' : ''}`}>{t(`whatIDo.flow.${step}`)}</span>
            </Fragment>
          ))}
        </div>
      </div>
      <div className="pad">
        <header>{t('whatIDo.team')}</header>
        <p style={{ margin: 0, padding: '12px 16px 0', color: 'var(--ink)' }}>{t('whatIDo.teamIntro')}</p>
        <ul>
          {agents.map((a) => <li key={a}>{t(`whatIDo.agents.${a}`)}</li>)}
        </ul>
      </div>
    </section>
  )
}
