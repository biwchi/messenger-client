import type { Message } from '../model/types'
import type { MessageLocalDBRepository } from './types'
import type { Peer } from '@/shared/types'
import { db } from '@/shared/db'
import { peerToId } from '@/shared/utils'
import { MessageMapper } from './message.mapper'

export class MessageLocalDB implements MessageLocalDBRepository {
  public async getMessage(messageId: number) {
    const message = await db.messages.get(messageId)
    return message ? MessageMapper.fromDb(message) : null
  }

  public async getMessagesByChatId(peer: Peer) {
    const messages = await db.messagesByChat.get(peerToId(peer))
    return messages ? messages.messages.map(MessageMapper.fromDb) : []
  }

  public async setMessage(message: Message) {
    await db.messages.put(MessageMapper.toDb(message), message.id)
  }

  public async pushMessagesByChatId(chatId: Peer, messages: Message[]) {
    const currentMessages = await db.messagesByChat
      .get(peerToId(chatId))
      .then(r => r?.messages ?? [])

    const currentIds = currentMessages.map(message => message.id)
    const notDuplicated = messages.filter(message => !currentIds.includes(message.id))

    const sorted = [
      ...currentMessages,
      ...notDuplicated.map(MessageMapper.toDb),
    ].sort((a, b) => a.id - b.id)

    db.messagesByChat.put({
      chatId: peerToId(chatId),
      messages: sorted,
    })
  }
}
