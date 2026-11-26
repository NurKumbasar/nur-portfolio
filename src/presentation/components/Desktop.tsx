import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useContent } from '../../application/state/useContent'
import { useLocale } from '../../application/state/useLocale'
import { useMascotChat } from '../../application/state/useMascotChat'
import { findGuideIntent, type AppId } from '../../application/useCases/guide'
import type { ChatService } from '../../domain/ports/ChatService'
import type { MessageSender } from '../../domain/ports/MessageSender'
import { translate, type TranslationKey } from '../i18n/translations'
import { AppIcon, type AppIconName } from './AppIcons'
import { Computer, type ComputerMood } from './Computer'
import { ContactForm } from './ContactForm'
import { JourneySection } from './JourneySection'
import { LinkGuard } from './LinkGuard'
import { ProfileLinks } from './ProfileLinks'
import { ProjectsSection } from './ProjectsSection'
import { SkillsSection } from './SkillsSection'

const TABS: readonly { id: AppId; icon: AppIconName; label: TranslationKey }[] = [
  { id: 'journey', icon: 'briefcase', label: 'journeyTitle' },
  { id: 'projects', icon: 'folder', label: 'projectsTitle' },
  { id: 'skills', icon: 'code', label: 'skillsTitle' },
  { id: 'contact', icon: 'mail', label: 'contactTitle' },
]

// Tek tıkla soru soran öneriler: boş kutuya bakıp ne yazacağını
// bilemeyenler için.
const SUGGESTIONS: TranslationKey[] = ['guideSuggestion1', 'guideSuggestion2', 'guideSuggestion3']

const HAPPY_MS = 1200

// İki bölme: solda tanıtım ve Libra ile sohbet, sağda sekmeli içerik.
export function Desktop(props: {
  messageSender: MessageSender
  chatService: ChatService
  /** Sekmelerin yanındaki düğmeler (tema, dil). */
  controls?: ReactNode
}) {
  const { locale } = useLocale()
  const profile = useContent().getProfile()
  const [active, setActive] = useState<AppId>('journey')
  const [input, setInput] = useState('')
  const [happy, setHappy] = useState(false)
  const happyTimer = useRef<number | undefined>(undefined)
  const talkRef = useRef<HTMLDivElement>(null)
  const chat = useMascotChat(props.chatService, {
    greeting: translate('mascotChatGreeting', locale),
    error: translate('mascotChatError', locale),
  })
  // İlk mesaj karşılama; onu seçili dilde ayrıca gösteriyoruz.
  const conversation = chat.messages.slice(1)

  // Yeni mesaj gelince konuşmanın sonuna kaydır.
  useEffect(() => {
    const list = talkRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [chat.messages, chat.isLoading])

  function cheer() {
    window.clearTimeout(happyTimer.current)
    setHappy(true)
    happyTimer.current = window.setTimeout(() => setHappy(false), HAPPY_MS)
  }

  function show(id: AppId) {
    setActive(id)
    cheer()
  }

  function ask(question: string) {
    const text = question.trim()
    if (!text || chat.isLoading) return
    setInput('')
    const intent = findGuideIntent(text)
    if (intent) show(intent.app)
    if (intent?.isCommand) {
      const title = translate(TABS.find((tab) => tab.id === intent.app)!.label, locale)
      chat.addExchange(text, `${title} ${translate('guideOpened', locale)}`)
      return
    }
    void chat.sendMessage(text)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    ask(input)
  }

  const panels: Record<AppId, ReactNode> = {
    journey: <JourneySection />,
    projects: <ProjectsSection />,
    skills: <SkillsSection />,
    contact: (
      <div className="contact">
        <h2>{translate('contactHeading', locale)}</h2>
        <p>{translate('contactIntro', locale)}</p>
        <ContactForm sender={props.messageSender} />
      </div>
    ),
  }

  const mood: ComputerMood = chat.isLoading ? 'thinking' : happy ? 'happy' : 'idle'

  return (
    <LinkGuard>
      <div className="desktop">
        <aside className="intro">
          <header className="intro-head">
            <h1>{profile.name}</h1>
            <p>{profile.role[locale]}</p>
          </header>
          <p className="intro-summary">{translate('introSummary', locale)}</p>
          <ProfileLinks />

          <div className="chat">
            {/* Libra sohbetin başında durur; karşılaması hep görünür. */}
            <div className="chat-greeting">
              <Computer mood={mood} label={translate('guidePet', locale)} onPet={cheer} />
              <p className="chat-message">{translate('guideText', locale)}</p>
            </div>
            {conversation.length === 0 && (
              <div className="chat-suggestions">
                {SUGGESTIONS.map((key) => (
                  <button key={key} type="button" onClick={() => ask(translate(key, locale))}>
                    {translate(key, locale)}
                  </button>
                ))}
              </div>
            )}
            <div className="chat-messages" ref={talkRef} role="log">
              {conversation.map((message, index) => (
                <p key={index} className={`chat-message chat-message-${message.role}`}>
                  {message.content}
                </p>
              ))}
              {chat.isLoading && <p className="chat-message chat-message-assistant">...</p>}
            </div>
            <form className="chat-form" onSubmit={handleSubmit}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={translate('mascotChatPlaceholder', locale)}
                aria-label={translate('guideInputLabel', locale)}
                maxLength={500}
              />
              <button type="submit" disabled={chat.isLoading}>
                {translate('mascotChatSend', locale)}
              </button>
            </form>
          </div>
        </aside>

        <div className="content">
          <header className="topbar">
            <nav className="tabs" aria-label={translate('appsLabel', locale)}>
              {TABS.map((tab) => (
                <button key={tab.id} type="button" aria-pressed={active === tab.id} onClick={() => show(tab.id)}>
                  <AppIcon name={tab.icon} size={18} />
                  {translate(tab.label, locale)}
                </button>
              ))}
            </nav>
            {props.controls}
          </header>
          <main className="stage">
            {/* Hepsi DOM'da durur; sekme değişince yazılan form kaybolmaz. */}
            {TABS.map((tab) => (
              <section
                key={tab.id}
                className="panel"
                aria-label={translate(tab.label, locale)}
                hidden={active !== tab.id}
              >
                {panels[tab.id]}
              </section>
            ))}
          </main>
        </div>
      </div>
    </LinkGuard>
  )
}
