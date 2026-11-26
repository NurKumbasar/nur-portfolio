import type { ChatService } from '../domain/ports/ChatService'
import type { MessageSender } from '../domain/ports/MessageSender'
import { Desktop } from './components/Desktop'
import { LanguageToggle } from './components/LanguageToggle'
import { ThemeToggle } from './components/ThemeToggle'

function App(props: { messageSender: MessageSender; chatService: ChatService }) {
  return (
    <Desktop
      messageSender={props.messageSender}
      chatService={props.chatService}
      controls={
        <div className="navbar-controls">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      }
    />
  )
}

export default App
