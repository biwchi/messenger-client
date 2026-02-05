import { createModule } from '@/shared/lib/di'
import { ChatListStore } from '../chat-list.store'
import { ChatStore } from '../chat.store'
import { CHAT_API_REPO_TOKEN, CHAT_DB_REPO_TOKEN } from '../repository'
import { ChatApiRepo, ChatDexieRepo } from '../repository'

export const chatModule = createModule(({ bind }) => (
  bind(ChatListStore).toSelf().inSingletonScope(),
  bind(ChatStore).toSelf().inSingletonScope(),
  bind(CHAT_API_REPO_TOKEN).to(ChatApiRepo).inSingletonScope(),
  bind(CHAT_DB_REPO_TOKEN).to(ChatDexieRepo).inSingletonScope(),
))
