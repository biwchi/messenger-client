import type { Chat } from '@/entities/chat/model'
import type { ChatApiRepository, ChatDBRepository } from '@/entities/chat/repository'
import { action, wrap } from '@reatom/core'
import { inject, injectable } from 'inversify'
import { AppStore } from '@/entities/app'
import { ChatListStore } from '@/entities/chat'
import { CHAT_API_REPO_TOKEN, CHAT_DB_REPO_TOKEN } from '@/entities/chat/repository'

@injectable()
export class LoadChatList {
  constructor(
    @inject(ChatListStore)
    private readonly chatListStore: ChatListStore,
    @inject(CHAT_DB_REPO_TOKEN)
    private readonly chatRepositoryLocal: ChatDBRepository,
    @inject(CHAT_API_REPO_TOKEN)
    private readonly chatRepository: ChatApiRepository,
    @inject(AppStore)
    private readonly appStore: AppStore,
  ) { }

  public execute = action(async () => {
    const lastSyncSeq = this.appStore.getLastSyncSeq()

    let chats: Chat[] = []

    if (lastSyncSeq === null) {
      chats = await wrap(this.chatRepository.getChats())
    }
    else {
      chats = await wrap(this.chatRepositoryLocal.getChats())
    }

    this.chatListStore.chats.set(chats)
    this.chatListStore.isLoading.set(false)
  }, 'chat-list:load-chat-list')
}
