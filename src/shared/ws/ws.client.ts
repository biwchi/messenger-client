import { io } from 'socket.io-client'

let wsToken: string | null = null

export const wsClient = io('', {
  auth(cb) {
    cb({ token: wsToken })
  },
})

export function setWsToken(token: string | null) {
  wsToken = token
}

export function disconnectWs() {
  wsClient.disconnect()
}
