import type { OpenChat } from './model'
import type { ChatListStore, ChatStore } from '@/entities/chat'
import { createDi } from '@/shared/lib/react/create-di'

interface ChatListDeps {
  chatListStore: ChatListStore
  chatStore: ChatStore
  openChat: OpenChat
}

export const { Injector: ChatListInjector, useDi: useChatListService } = createDi<ChatListDeps>()
