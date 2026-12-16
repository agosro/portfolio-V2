import { useTranslation } from 'react-i18next'
import { stack } from '../../data/stack'

export function TechStack() {
  const { t } = useTranslation()

  return (
    <section id="stack">
      <h2>{t('stack.title')}</h2>
      <div className="grid3">
        {stack.map(({ key, color, items }) => (
          <article key={key} className={`box folder ${color}`}>
            <h3>{t(`stack.categories.${key}`)}</h3>
            <div>
              {items.map((item) => {
                const label = typeof item === 'string' ? item : t(item.key)
                return <span key={label} className="pill">{label}</span>
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
