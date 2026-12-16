import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ProjectCard } from '../ui/ProjectCard'
import { CarouselControls } from '../ui/CarouselControls'
import { projects } from '../../data/projects'

const GAP = 22
const filters = ['all', 'ia', 'web']

export function Projects() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState({ current: 0, total: 1 })
  const track = useRef(null)
  const shown = projects.filter((p) => filter === 'all' || p.category === filter)

  const step = () => (track.current.firstElementChild?.offsetWidth ?? 360) + GAP

  const measure = useCallback(() => {
    const el = track.current
    const max = el.scrollWidth - el.clientWidth
    const total = Math.round(max / step() + 0.4) + 1
    const current = el.scrollLeft >= max - 4 ? total - 1 : Math.min(total - 1, Math.round(el.scrollLeft / step()))
    setPage({ current, total })
  }, [])

  useEffect(() => {
    track.current.scrollTo({ left: 0 })
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [filter, measure])

  const goTo = (i) => track.current.scrollTo({ left: i * step(), behavior: 'smooth' })

  const filterLabel = (f) => {
    if (f === 'all') return t('projects.all', { count: projects.length })
    return f === 'ia' ? t('projects.ai') : t('projects.web')
  }

  return (
    <section id="proyectos">
      <div className="phead">
        <h2>{t('projects.title')}</h2>
        <div className="ctl">
          {filters.map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{filterLabel(f)}</button>
          ))}
          <span style={{ display: 'flex', gap: 8 }}>
            <button aria-label={t('projects.prev')} onClick={() => goTo(page.current - 1)}>←</button>
            <button className="peri" aria-label={t('projects.next')} onClick={() => goTo(page.current + 1)}>→</button>
          </span>
        </div>
      </div>
      <div className="track" ref={track} onScroll={measure}>
        {shown.map((p) => <ProjectCard key={p.id} {...p} />)}
      </div>
      <CarouselControls {...page} onDotClick={goTo} />
    </section>
  )
}
