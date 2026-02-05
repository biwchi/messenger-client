import type { Peer } from './types'

export function peerToId(peer: Peer): string {
  return `${peer.type}:${peer.id}`
}
