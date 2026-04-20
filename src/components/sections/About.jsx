import { SectionHeader } from '../ui/SectionHeader'
import { Code2, Bug, Zap, Shield } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export function About() {
  const { t } = useTranslation()
  const expertise = [
    {
      icon: Code2,
      title: t('about.cards.fullstack.title'),
      description: t('about.cards.fullstack.description'),
    },
    {
      icon: Bug,
      title: t('about.cards.qa.title'),
      description: t('about.cards.qa.description'),
    },
    {
      icon: Shield,
      title: t('about.cards.ai.title'),
      description: t('about.cards.ai.description'),
    },
    {
      icon: Zap,
      title: t('about.cards.perf.title'),
      description: t('about.cards.perf.description'),
    },
  ]

  return (
    <section id="about" className="w-full py-24" data-reveal>
      <div className="max-w-[1200px] mx-auto px-[5vw]">
      <SectionHeader
        label={t('about.label')}
        title={t('about.title')}
        subtitle={t('about.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {expertise.map((item, idx) => (
          <div
            key={idx}
            className="card-glass rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col"
          >
            <div className="w-12 h-12 rounded-full bg-periwinkle/20 border border-periwinkle/40 flex items-center justify-center mb-4 flex-shrink-0">
              <item.icon className="w-6 h-6 text-periwinkle" />
            </div>
            <h3 className="text-base font-bold text-ink mb-3 tracking-tight">{item.title}</h3>
            <p className="text-soft text-sm font-light leading-relaxed flex-1">{item.description}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  )
}
