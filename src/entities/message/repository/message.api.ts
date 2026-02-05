import type { MessageDto, SendMessageDto } from './message.dto'
import type { MessageRepository } from './types'
import type { Peer } from '@/shared/types'
import { httpClient } from '@/shared/api'

export class MessageApi implements MessageRepository {
  public sendMessage(dto: SendMessageDto) {
    return httpClient.post<MessageDto>('/messages/send-message', { data: dto })
  }

  public getHistory(chatId: Peer, options?: {
    limit?: number
    beforeMessageId?: number
  }) {
    return httpClient.post<MessageDto[]>('/messages/get-history', { data: { chatId, ...options } })
  }
}
