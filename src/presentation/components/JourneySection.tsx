import { useContent } from '../../application/state/useContent'
import { useLocale } from '../../application/state/useLocale'
import { translate } from '../i18n/translations'
import { AppIcon } from './AppIcons'
import { EducationCard } from './EducationCard'
import { ExperienceCard } from './ExperienceCard'
import { LanguagesSection } from './LanguagesSection'

// Solda deneyim, sağda eğitim ve diller. Deneyimler kısa satırlar; tıklanan açılır,
// böylece hepsi ekrana sığar.
export function JourneySection() {
  const { locale } = useLocale()
  const content = useContent()

  return (
    <section className="section" id="journey">
      <h2 className="section-title">{translate('journeyTitle', locale)}</h2>

      <div className="journey">
        <div>
          <p className="journey-label icon-title">
            <AppIcon name="briefcase" size={16} />
            {translate('experienceTitle', locale)}
          </p>
          {content.getExperiences(locale).map((experience, index) => (
            <ExperienceCard
              key={experience.company + experience.period}
              experience={experience}
              isCurrent={index === 0}
            />
          ))}
        </div>
        <div>
          <p className="journey-label icon-title">
            <AppIcon name="cap" size={16} />
            {translate('educationTitle', locale)}
          </p>
          {content.getEducations(locale).map((education) => (
            <EducationCard key={education.institution + education.period} education={education} />
          ))}
          <LanguagesSection />
        </div>
      </div>
    </section>
  )
}
