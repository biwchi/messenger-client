import type { Message } from '../model/types'
import type { MessageDto } from './message.dto'
import type { DexieMessage } from '@/shared/db'

export class MessageMapper {
  static fromDto(dto: MessageDto): Message {
    return {
      id: dto.id,
      chatId: dto.chatId,
      senderId: dto.senderId,
      text: dto.text,
      entities: dto.entities,
    }
  }

  static fromDb(dbMessage: DexieMessage): Message {
    return {
      id: dbMessage.id,
      chatId: dbMessage.chatId,
      senderId: dbMessage.senderId,
      text: dbMessage.text,
      entities: dbMessage.entities,
    }
  }

  static toDb(message: Message): DexieMessage {
    return {
      id: message.id,
      chatId: message.chatId,
      senderId: message.senderId,
      text: message.text,
      entities: message.entities,
    }
  }
}
