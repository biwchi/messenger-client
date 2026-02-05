import type { ChatType } from '../model'

export interface ChatDto {
  id: number
  title: string
  type: ChatType
  photo: unknown | null
}
