import { useState } from 'react'
import { Tag } from './Tag'
import { useTranslation } from 'react-i18next'

export function ProjectCard({ title, description, tags, image, github, live }) {
  const { t } = useTranslation()
  const [isExpanded, setIsExpanded] = useState(false)

  const canToggle = typeof description === 'string' && description.length > 140

  const handleToggle = (e) => {
    e.stopPropagation()
    setIsExpanded(v => !v)
  }

  return (
    <div className="card-glass rounded-3xl overflow-hidden flex flex-col shrink-0 w-[calc(100vw-10vw)] md:w-80 lg:w-[400px] min-h-[480px] lg:min-h-[520px] group hover:-translate-y-1 transition-all duration-300">

      {/* Imagen */}
      <div className="aspect-video shrink-0 bg-gradient-to-br from-sky/50 via-lilac/40 to-periwinkle/30 relative overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-steel/40">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <path d="M21 15l-5-5L5 21"/>
            </svg>
            <span className="text-[10px] tracking-widest uppercase">{t('projectCard.addScreenshot')}</span>
          </div>
        )}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-sky via-periwinkle to-lilac opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6 flex flex-col flex-1">
        <h3 className="font-serif text-lg sm:text-xl text-ink tracking-tight mb-2">{title}</h3>
        <div className="flex flex-col flex-1">
          <p
            className={
              [
                'text-soft text-xs sm:text-sm font-light leading-relaxed',
                isExpanded
                  ? 'mb-2'
                  : 'line-clamp-4 mb-3 sm:mb-4',
              ].join(' ')
            }
          >
            {description}
          </p>

          {canToggle && (
            <button
              type="button"
              className="text-periwinkle text-xs font-medium self-start hover:text-ink transition-colors mb-3 sm:mb-4"
              onClick={handleToggle}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
            >
              {isExpanded ? t('projectCard.readLess') : t('projectCard.readMore')}
            </button>
          )}

          {!isExpanded && (
            <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-5">
              {tags.map((tag, idx) => (
                <Tag key={`${tag.label}-${idx}`} label={tag.label} variant={tag.variant} />
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 mt-auto">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="text-steel text-xs font-medium inline-flex items-center gap-1.5 hover:text-ink transition-colors">
              {t('projectCard.github')}
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10"/>
              </svg>
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="text-periwinkle text-xs font-medium inline-flex items-center gap-1.5 hover:text-ink transition-colors">
              {t('projectCard.liveDemo')}
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10"/>
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}