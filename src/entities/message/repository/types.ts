import type { Message } from '../model/types'
import type { SendMessageDto } from './message.dto'
import type { Peer } from '@/shared/types'

export interface MessageRepository {
  sendMessage: (dto: SendMessageDto) => Promise<Message>
  getHistory: (peer: Peer, options?: {
    limit?: number
    beforeMessageId?: number
  }) => Promise<Message[]>
}

export interface MessageLocalDBRepository {
  getMessage: (messageId: number) => Promise<Message | null>
  setMessage: (message: Message) => Promise<void>
  getMessagesByChatId: (peer: Peer, options?: {
    limit?: number
    beforeMessageId?: number
  }) => Promise<Message[]>
  pushMessagesByChatId: (peer: Peer, messages: Message[]) => Promise<void>
}
