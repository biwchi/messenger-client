import { reatomComponent } from '@reatom/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { useChatHeaderService } from '../chat-header.injector'

export const ChatHeader = reatomComponent(() => {
  const {
    chatStore: { chat },
  } = useChatHeaderService()

  const chatData = chat()

  if (!chatData) {
    return null
  }

  return (
    <div className="flex items-center justify-between p-2 border-b bg-card">
      <div className="flex items-center gap-2">
        <Avatar
          className="size-12.5"
        >
          <AvatarImage src={undefined} />
          <AvatarFallback>{chatData.title.charAt(0)}</AvatarFallback>
        </Avatar>

        <div>
          <h3 className="text-sm font-medium">
            {chatData.title}
          </h3>
        </div>
      </div>
    </div>
  )
})
