import { reatomComponent } from '@reatom/react'
import { MessageCircle } from 'lucide-react'
import { ChatItem } from '@/entities/chat/ui'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/empty'
import { useChatListService } from '../chat-list.injector'

export const ChatList = reatomComponent(() => {
  const {
    chatListStore: { chats, isLoading },
    openChat,
  } = useChatListService()

  return (
    <div className="flex flex-1 flex-col">
      {chats().length === 0 && !isLoading() && (
        <Empty className="flex-1">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MessageCircle />
            </EmptyMedia>
            <EmptyTitle>
              No chats
            </EmptyTitle>
          </EmptyHeader>
        </Empty>
      )}

      {chats().map(chat => (
        <ChatItem
          key={chat.uniqueId}
          label={chat.title}
          onClick={() => openChat.execute(chat)}
        />
      ))}
    </div>
  )
})
