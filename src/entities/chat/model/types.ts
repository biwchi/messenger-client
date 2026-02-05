import type { Peer } from '@/shared/types'

export type ChatType = 'group' | 'direct' | 'channel'

export interface Chat {
  chatId: number
  peer: Peer
  title: string
  type: ChatType
  photo: unknown | null
  lastMessageId: number
}
