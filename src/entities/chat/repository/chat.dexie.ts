import type { ChatDBRepository } from './types'
import type { Peer } from '@/shared/types'
import { db } from '@/shared/db'
import { ChatMapper } from './chat.mapper'

export class ChatDexieRepo implements ChatDBRepository {
  public async getChats() {
    return db.chats.toArray().then(chats => chats.map(ChatMapper.fromDb))
  }

  public async getChat(chatId: Peer) {
    const chat = await db.chats.get(ChatMapper.resolveUniqueId(chatId))

    if (chat) {
      return ChatMapper.fromDb(chat)
    }

    return null
  }
}
