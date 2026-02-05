import type { WsServerEvent } from './ws.protocol'
import { wsClient } from './ws.client'

type Listener = (event: WsServerEvent<string, unknown>) => void

const listeners = new Set<Listener>()

export function initWsListeners() {
  wsClient.on('event', (event) => {
    if (typeof event !== 'object') {
      return
    }

    if (!('type' in event) || typeof event.type !== 'string') {
      return
    }

    listeners.forEach(listener => listener(event))
  })
}

export function subscribeWs(listener: Listener) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}
