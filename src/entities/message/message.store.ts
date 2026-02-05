import type { Message } from './model/types'
import type { Peer } from '@/shared/types'
import { action, atom, computed } from '@reatom/core'
import { injectable } from 'inversify'
import { peerToId } from '@/shared/utils'

@injectable()
export class MessageStore {
  constructor() { }

  private _chatPeer = atom<string | null>(null)
  private _messages = atom<{ [chatPeer: string]: Message[] }>({})

  public chatMessages = computed(() => {
    const peerId = this._chatPeer()
    return peerId ? this._messages()[peerId] ?? [] : []
  })

  public openChat = action((chatPeer: Peer) => {
    this._chatPeer.set(peerToId(chatPeer))
  })

  public closeChat = action(() => {
    this._chatPeer.set(null)
  })

  public pushMessages = action((chatPeer: Peer, messages: Message[]) => {
    const peerString = peerToId(chatPeer)
    const currentMessages = this._messages()[peerString] ?? []
    const currentMessagesIds = currentMessages.map(message => message.id)

    const newMessages = messages.filter(message => !currentMessagesIds.includes(message.id))

    this._messages.set({
      ...this._messages(),
      [peerString]: [...currentMessages, ...newMessages],
    })
  })
}
