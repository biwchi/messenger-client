import type { DexieDB } from './types'
import Dexie from 'dexie'

export const db = new Dexie('messenger-db') as DexieDB

db.version(1).stores({
  chats: 'uniqueId',
  messages: 'id',
  messagesByChat: 'chatId',
})
