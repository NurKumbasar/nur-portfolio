import { useContent } from '../../application/state/useContent'
import { useLocale } from '../../application/state/useLocale'
import { translate } from '../i18n/translations'
import { MailIcon, FileIcon, GithubIcon, LinkedinIcon } from './SocialIcons'

export function ProfileLinks() {
  const { locale } = useLocale()
  const profile = useContent().getProfile()
  const mailSubject = encodeURIComponent(translate('cvRequestSubject', locale))

  const links = [
    { label: translate('contactEmail', locale), href: `mailto:${profile.email}`, icon: <MailIcon /> },
    { label: 'GitHub', href: profile.githubUrl, icon: <GithubIcon /> },
    { label: 'LinkedIn', href: profile.linkedinUrl, icon: <LinkedinIcon /> },
    { label: translate('cvRequest', locale), href: `mailto:${profile.email}?subject=${mailSubject}`, icon: <FileIcon /> },
  ]

  return (
    <div className="profile-links">
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
          {link.icon}
          {link.label}
        </a>
      ))}
    </div>
  )
}
