import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const NOTION_URL = 'https://sky-fragrance-559.notion.site/eaba181499cc45f5b9aade56f9314627?v=5b368e52b34c4a52967e116ecf26b24c'

export function QAWork() {
  const { t } = useTranslation()

  return (
    <section id="qa" className="box player">
      <span className="disc" />
      <div>
        <h3>{t('qaWork.title')}</h3>
        <p>{t('qaWork.body')}</p>
      </div>
      <a className="btn lime" style={{ color: 'var(--ink)' }} href={NOTION_URL} target="_blank" rel="noopener noreferrer">{t('qaWork.view')}<ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>
  )
}
