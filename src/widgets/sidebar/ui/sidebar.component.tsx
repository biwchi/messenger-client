import { ChatListStore, ChatStore } from '@/entities/chat'
import { SearchInjector, SearchStore } from '@/entities/search'
import { SearchInput } from '@/entities/search/ui'
import { ChatListInjector } from '@/features/chat-list'
import { OpenChat } from '@/features/chat-list/model'
import { ChatList } from '@/features/chat-list/ui'
import { createModuleInjector } from '@/shared/lib/di'

const inject = createModuleInjector([
  ChatListStore,
  SearchStore,
  ChatStore,
  OpenChat,
])

export function Sidebar() {
  const chatListStore = inject(ChatListStore)
  const searchStore = inject(SearchStore)
  const chatStore = inject(ChatStore)
  const openChat = inject(OpenChat)

  return (
    <div className="flex h-screen bg-card w-full max-w-96 border-r flex-col">
      <SearchInjector value={{ searchStore }}>
        <div className="p-4 border-b pb-2">
          <h1 className="text-center mb-2">
            Chats
          </h1>

          <SearchInput />
        </div>
      </SearchInjector>

      <ChatListInjector value={{ chatListStore, chatStore, openChat }}>
        <ChatList />
      </ChatListInjector>
    </div>
  )
}
