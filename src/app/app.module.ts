import { AppStore } from '@/entities/app'
import { SendMessage } from '@/features/chat-input'
import { CloseChat, LoadChatList, OpenChat } from '@/features/chat-list/model'
import { createModule } from '@/shared/lib/di'

export const appModule = createModule(({ bind }) => {
  bind(AppStore).toSelf().inSingletonScope()
  bind(LoadChatList).toSelf().inSingletonScope()
  bind(OpenChat).toSelf().inSingletonScope()
  bind(CloseChat).toSelf().inSingletonScope()
  bind(SendMessage).toSelf().inSingletonScope()
})
