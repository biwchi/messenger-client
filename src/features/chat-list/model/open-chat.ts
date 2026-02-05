import type { Chat } from '@/entities/chat/model'
import type { MessageLocalDBRepository, MessageRepository } from '@/entities/message/repository'
import { action, wrap } from '@reatom/core'
import { inject } from 'inversify'
import { AppStore } from '@/entities/app'
import { ChatStore } from '@/entities/chat'
import { MessageStore } from '@/entities/message'
import { MESSAGE_API_REPO_TOKEN, MESSAGE_LOCAL_DB_REPO_TOKEN } from '@/entities/message/repository'

export class OpenChat {
  constructor(
    @inject(ChatStore)
    private readonly chatStore: ChatStore,
    @inject(MessageStore)
    private readonly messageStore: MessageStore,
    @inject(MESSAGE_API_REPO_TOKEN)
    private readonly messageApiRepository: MessageRepository,
    @inject(MESSAGE_LOCAL_DB_REPO_TOKEN)
    private readonly messageLocalDbRepository: MessageLocalDBRepository,
    @inject(AppStore)
    private readonly appStore: AppStore,
  ) { }

  public execute = action(async (chat: Chat) => {
    const limit = this.appStore.chatMessagesLimit()

    this.chatStore.openChat(chat)
    this.messageStore.openChat(chat.peer)

    if (chat.lastMessageId === null) {
      return
    }

    const storedMessages = this.messageStore.chatMessages()

    if (storedMessages.length && storedMessages[0]?.id === chat.lastMessageId) {
      return
    }

    if (storedMessages.length) {
      const localBeforeLast = await wrap(
        this.messageLocalDbRepository.getMessagesByChatId(chat.peer, {
          limit,
          beforeMessageId: chat.lastMessageId,
        }),
      )
    }

    const localMessages = await wrap(this.messageLocalDbRepository.getMessagesByChatId(
      chat.peer,
    ))

    const localFirst = localMessages[0]

    if (localMessages.length) {
      const hasMessagesGap = chat.lastMessageId > localFirst.id

      if (hasMessagesGap) {
        const messages = await wrap(this.messageApiRepository.getHistory(chat.peer, {
          limit: 50,
          beforeMessageId: chat.lastMessageId,
        }))
      }
    }

    if (localMessages.length === limit) {
      this.messageStore.pushMessages(chat.peer, localMessages)
      this.chatStore.isMessagesLoading.set(false)

      return
    }

    if (!localMessages.length) {
      this.chatStore.isMessagesLoading.set(true)
    }

    const messages = await wrap(this.messageApiRepository.getHistory(chat.peer, {
      limit: 50,
      beforeMessageId: localMessages.length ? localFirst.id : undefined,
    }))

    this.messageLocalDbRepository.pushMessagesByChatId(chat.peer, messages)
    this.messageStore.pushMessages(chat.peer, [...localMessages, ...messages])
    this.chatStore.isMessagesLoading.set(false)
  })
}
