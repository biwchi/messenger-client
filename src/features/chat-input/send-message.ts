import type { ChatApiRepository, ChatDBRepository } from '@/entities/chat/repository'
import type { Message } from '@/entities/message/model'
import type { MessageLocalDBRepository, MessageRepository } from '@/entities/message/repository'
import { action } from '@reatom/core'
import { inject } from 'inversify'
import { AuthSessionStore } from '@/entities/auth'
import { ChatStore } from '@/entities/chat'
import { CHAT_API_REPO_TOKEN, CHAT_DB_REPO_TOKEN } from '@/entities/chat/repository'
import { MessageStore } from '@/entities/message'
import { MESSAGE_API_REPO_TOKEN, MESSAGE_LOCAL_DB_REPO_TOKEN } from '@/entities/message/repository'
import { getTempMessageId } from '@/entities/message/utils'

export class SendMessage {
  constructor(
    @inject(ChatStore)
    private readonly chatStore: ChatStore,
    @inject(AuthSessionStore)
    private readonly sessionStore: AuthSessionStore,
    @inject(MessageStore)
    private readonly messageStore: MessageStore,
    @inject(CHAT_API_REPO_TOKEN)
    private readonly chatApiRepository: ChatApiRepository,
    @inject(CHAT_DB_REPO_TOKEN)
    private readonly chatDbRepository: ChatDBRepository,
    @inject(MESSAGE_API_REPO_TOKEN)
    private readonly messageApiRepository: MessageRepository,
    @inject(MESSAGE_LOCAL_DB_REPO_TOKEN)
    private readonly messageLocalDbRepository: MessageLocalDBRepository,
  ) { }

  public execute = action(async () => {
    const user = this.sessionStore.getUserOrThrow()
    const chat = this.chatStore.chat()
    const text = this.chatStore.chatInputText()

    if (!chat || !text) {
      return
    }

    const tempId = getTempMessageId()
    const tempMessage: Message = {
      chatId: chat.chatId,
      text,
      senderId: user.id,
      id: tempId,
    }

    this.messageStore.pushMessages(chat.peer, [tempMessage])

    const message = await this.messageApiRepository.sendMessage({
      chatId: chat.peer,
      text,
    })
  })
}
