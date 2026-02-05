import type { Chat } from '../model'
import type { ChatDto } from './chat.dto'
import type { DexieChat } from '@/shared/db'
import type { Peer } from '@/shared/types'

export class ChatMapper {
  static resolveUniqueId(dto: Peer): string {
    return `${dto.type}:${dto.id}`
  }

  static toPeer(dto: ChatDto): Peer {
    if (dto.type === 'direct') {
      return {
        id: dto.id,
        type: 'user',
      }
    }

    return {
      id: dto.id,
      type: dto.type,
    }
  }

  static fromDto(dto: ChatDto): Chat {
    const peer = ChatMapper.toPeer(dto)

    return {
      chatId: dto.id,
      peer,
      uniqueId: ChatMapper.resolveUniqueId(peer),
      title: dto.title,
      type: dto.type,
      photo: dto.photo,
    }
  }

  static fromDb(dbChat: DexieChat): Chat {
    return {
      chatId: dbChat.chatId,
      uniqueId: dbChat.uniqueId,
      peer: dbChat.peer,
      title: dbChat.title,
      type: dbChat.type,
      photo: dbChat.photo,
    }
  }
}
