import { useContent } from '../../application/state/useContent'
import { useLocale } from '../../application/state/useLocale'
import { translate } from '../i18n/translations'
import { AppIcon } from './AppIcons'
import { LanguageCard } from './LanguageCard'

export function LanguagesSection() {
  const { locale } = useLocale()
  const content = useContent()
  return (
    <div className="languages">
      <h3 className="journey-label icon-title">
        <AppIcon name="globe" size={16} />
        {translate('languagesTitle', locale)}
      </h3>
      <div className="grid">
        {content.getLanguages(locale).map((language) => (
          <LanguageCard key={language.name} language={language} />
        ))}
      </div>
    </div>
  )
}
