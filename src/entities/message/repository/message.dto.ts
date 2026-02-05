import type { MessageEntityType } from '../model/types'
import type { Peer } from '@/shared/types'

export interface MessageEntityDto {
  type: MessageEntityType
  offset: number
  length: number
  url?: string
  userId?: number
  customEmojiId?: number
}

export interface SendMessageDto {
  chatId: Peer
  text: string
  entities?: MessageEntityDto[]
}

export interface MessageDto {
  id: number
  chatId: number
  senderId: number
  text: string
  entities?: MessageEntityDto[]
}
