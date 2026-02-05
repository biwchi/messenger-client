import type { ChatStore } from '@/entities/chat'
import { createDi } from '@/shared/lib/react/create-di'

interface ChatHeaderDeps {
  chatStore: ChatStore
}

export const { Injector: ChatHeaderInjector, useDi: useChatHeaderService } = createDi<ChatHeaderDeps>()
