export type MessageEntityType = |
  'bold'
  | 'italic'
  | 'underline'
  | 'strikethrough'
  | 'spoiler'
  | 'url'
  | 'text-link'
  | 'mention'
  | 'custom-emoji'

export interface MessgaeEntity {
  type: MessageEntityType
  offset: number
  length: number
  url?: string
  userId?: number
  customEmojiId?: number
}

export interface Message {
  id: number
  chatId: number
  senderId: number
  text: string
  entities?: MessgaeEntity[]
}
