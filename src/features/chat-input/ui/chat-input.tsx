import type { SendMessage } from '../send-message'
import type { ChatStore } from '@/entities/chat'
import { reatomComponent } from '@reatom/react'
import { Paperclip, Send } from 'lucide-react'
import { createDi } from '@/shared/lib/react/create-di'

export const { Injector: ChatInputInjector, useDi: useChatInputService } = createDi<{
  chatStore: ChatStore
  sendMessage: SendMessage
}>()

export const ChatInput = reatomComponent(() => {
  const {
    chatStore: { chatInputText },
    sendMessage,
  } = useChatInputService()

  return (
    <div className="bg-card gap-4 flex items-center p-4 border-t w-full">
      <Paperclip className="text-muted-foreground" />

      <input
        className="flex-1 outline-none placeholder:text-muted-foreground"
        placeholder="Write a message..."
        type="text"
        value={chatInputText()}
        onChange={e => chatInputText.set(e.target.value)}
      />

      <button
        disabled={chatInputText().length === 0}
        className="text-primary"
        onClick={() => sendMessage.execute()}
      >
        <Send />
      </button>
    </div>
  )
})
