import type { ChatDto } from './chat.dto'
import type { ChatApiRepository } from './types'
import type { Peer } from '@/shared/types'
import { httpClient } from '@/shared/api'
import { ChatMapper } from './chat.mapper'

export class ChatApiRepo implements ChatApiRepository {
  public async getChats() {
    return httpClient
      .get<ChatDto[]>('/chats')
      .then(chats => chats.map(ChatMapper.fromDto))
  }

  public async getChat(chatId: Peer) {
    return httpClient
      .get<ChatDto>(`/chats/${chatId.id}`)
      .then(ChatMapper.fromDto)
  }
}
