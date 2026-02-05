import type { Chat } from './model'
import { atom } from '@reatom/core'
import { injectable } from 'inversify'

@injectable()
export class ChatListStore {
  constructor(
  ) { }

  public chats = atom<Chat[]>([])
  public isLoading = atom<boolean>(true)
}
