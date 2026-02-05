import { useEventListener } from '@siberiacancode/reactuse'
import { ChatStore } from '@/entities/chat'
import { ChatHeaderInjector } from '@/features/chat-header'
import { ChatHeader } from '@/features/chat-header/ui'
import { SendMessage } from '@/features/chat-input'
import { ChatInput, ChatInputInjector } from '@/features/chat-input/ui'
import { CloseChat } from '@/features/chat-list/model'
import { ChatMessages } from '@/features/chat-messages/ui'
import { createModuleInjector } from '@/shared/lib/di'

const inject = createModuleInjector([
  CloseChat,
  ChatStore,
  SendMessage,
])

export function Chat() {
  const chatStore = inject(ChatStore)
  const sendMessage = inject(SendMessage)
  const closeChat = inject(CloseChat)

  useEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeChat.execute()
    }
  })

  return (
    <div className="flex flex-1 flex-col">
      <ChatHeaderInjector value={{ chatStore }}>
        <ChatHeader />
      </ChatHeaderInjector>

      <ChatMessages />

      <div className="flex-1" />
      <ChatInputInjector value={{ chatStore, sendMessage }}>
        <ChatInput />
      </ChatInputInjector>
    </div>

  )
}
