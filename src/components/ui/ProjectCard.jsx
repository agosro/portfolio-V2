import { ArrowUpRight, Github } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export function ProjectCard({ id, color, file, badge, badgeKey, image, tags, github, live }) {
  const { t } = useTranslation()
  const title = t(`projectsData.${id}.title`)

  return (
    <article className="box proj">
      <header className={color}>
        {file}
        <span className="pill">{badgeKey ? t(badgeKey) : badge}</span>
      </header>
      <img src={image} alt={title} loading="lazy" />
      <div className="body">
        <h3>{title}</h3>
        <p>{t(`projectsData.${id}.description`)}</p>
        <div className="tags">
          {tags.map((tag) => <span key={tag} className="pill">{tag}</span>)}
        </div>
      </div>
      <footer>
        {live && <a className="btn peri" href={live} target="_blank" rel="noopener noreferrer">Demo<ArrowUpRight size={16} aria-hidden="true" /></a>}
        <a className={`btn ${live ? '' : 'teal'}`} href={github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />GitHub</a>
      </footer>
    </article>
  )
}
