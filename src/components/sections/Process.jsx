import { useTranslation } from 'react-i18next'

const steps = [
  { key: 'analyze', color: 'lime', tag: '' },
  { key: 'design', color: 'peri2', tag: '' },
  { key: 'validate', color: 'white', tag: 'lime' },
  { key: 'ship', color: 'teal', tag: 'peri' },
]

export function Process() {
  const { t } = useTranslation()

  return (
    <section id="proceso">
      <h2>{t('process.title')}</h2>
      <div className="steps">
        {steps.map(({ key, color, tag }) => (
          <div key={key} className={`step ${color}`}>
            <span className={`pill ${tag}`}>{t(`process.${key}.tag`)}</span>
            <h3>{t(`process.${key}.title`)}</h3>
            <p>{t(`process.${key}.body`)}</p>
          </div>
        ))}
      </div>
      <div className="checker" />
    </section>
  )
}
