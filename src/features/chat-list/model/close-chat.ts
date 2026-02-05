import { inject, injectable } from 'inversify'
import { ChatStore } from '@/entities/chat'
import { MessageStore } from '@/entities/message'

@injectable()
export class CloseChat {
  constructor(
    @inject(ChatStore)
    private readonly chatStore: ChatStore,
    @inject(MessageStore)
    private readonly meessageStore: MessageStore,
  ) { }

  public execute() {
    this.chatStore.closeChat()
    this.meessageStore.closeChat()
  }
}
