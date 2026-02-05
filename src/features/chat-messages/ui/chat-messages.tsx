import { reatomComponent } from '@reatom/react'
import { ChatStore } from '@/entities/chat'
import { MessageStore } from '@/entities/message'
import { createModuleInjector } from '@/shared/lib/di'

const inject = createModuleInjector([
  MessageStore,
  ChatStore,
])

export const ChatMessages = reatomComponent(() => {
  const { chatMessages } = inject(MessageStore)
  const {
    isMessagesLoading,
  } = inject(ChatStore)

  return (
    <div>
      <h1></h1>

      {isMessagesLoading()
        ? <div>Loading...</div>
        : chatMessages().map(message => (
          <div key={message.id}>
            <p>{message.text}</p>
          </div>
        ))}
    </div>
  )
})
