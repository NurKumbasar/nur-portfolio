import { useContent } from '../../application/state/useContent'
import { useLocale } from '../../application/state/useLocale'
import { translate } from '../i18n/translations'
import { SkillCard } from './SkillCard'

// İçerikteki kategori sırasıyla eşleşir: diller, kütüphaneler, araçlar, kavramlar.
const ICONS = ['code', 'layers', 'wrench', 'bulb'] as const

export function SkillsSection() {
  const { locale } = useLocale()
  const content = useContent()
  return (
    <section className="section" id="skills">
      <h2 className="section-title">{translate('skillsTitle', locale)}</h2>
      <div className="grid">
        {content.getSkillCategories(locale).map((category, index) => (
          <SkillCard key={category.title} category={category} icon={ICONS[index]} />
        ))}
      </div>
    </section>
  )
}
