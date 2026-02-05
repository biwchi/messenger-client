import type { Chat } from './model'
import { action, atom, computed } from '@reatom/core'
import { injectable } from 'inversify'

@injectable()
export class ChatStore {
  constructor(
  ) { }

  private savedScrollPositions = new Map<number, number>()

  public chat = atom<Chat | null>(null)

  public chatInputText = atom<string>('')

  public isMessagesLoading = atom<boolean>(false)
  public isDetailInfoOpen = atom<boolean>(false)
  public isSearchOpen = atom<boolean>(false)
  public isEdit = atom<boolean>(false)
  public isSelect = atom<boolean>(false)

  public isChatViewOpen = computed(() => this.chat() !== null)

  public resetStates = action(() => {
    this.isDetailInfoOpen.set(false)
    this.isSearchOpen.set(false)
    this.isEdit.set(false)
    this.isSelect.set(false)
  }, 'chat:reset-states')

  public openChat = action((chat: Chat) => {
    this.resetStates()
    this.chat.set(chat)
  }, 'chat:open-chat')

  public closeChat = action(() => {
    this.chat.set(null)
    this.resetStates()
  }, 'chat:close-chat')
}
