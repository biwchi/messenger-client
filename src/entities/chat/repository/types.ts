import type { Chat } from '../model'
import type { Peer } from '@/shared/types'

export interface ChatApiRepository {
  getChats: () => Promise<Chat[]>
  getChat: (chatId: Peer) => Promise<Chat | null>
}

export interface ChatDBRepository {
  getChats: () => Promise<Chat[]>
  getChat: (chatId: Peer) => Promise<Chat | null>
}
