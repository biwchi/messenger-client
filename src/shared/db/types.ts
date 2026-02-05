import type Dexie from 'dexie'
import type { EntityTable } from 'dexie'
import type { Peer } from '../types'

export interface DexieChat {
  id: string
  chatId: number
  peer: Peer
  title: string
  photo: unknown | null
  type: 'group' | 'direct' | 'channel'
}

export interface DexieMessage {
  id: number
  chatId: string
  senderId: number
  text: string
  entities?: {
    type: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'spoiler' | 'url' | 'text-link' | 'mention' | 'custom-emoji'
    offset: number
    length: number
    url?: string
    userId?: number
    customEmojiId?: number
  }[]
}

export interface DexieMessagesByChat {
  chatId: string
  messages: DexieMessage[]
}

export type DexieDB = Dexie & {
  chats: EntityTable<DexieChat, 'id'>
  messages: EntityTable<DexieMessage, 'id'>
  messagesByChat: EntityTable<DexieMessagesByChat, 'chatId'>
}
