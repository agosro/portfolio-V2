import { useTranslation } from 'react-i18next'

export function CarouselControls({ current, total, onDotClick }) {
  const { t } = useTranslation()

  return (
    <div className="dots">
      {total > 1 && Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          aria-label={t('projects.page', { num: i + 1 })}
          aria-current={i === current}
          onClick={() => onDotClick(i)}
        />
      ))}
    </div>
  )
}
