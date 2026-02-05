import type { ChatApiRepository, ChatDBRepository } from '.'
import { createToken } from '@/shared/lib/di'

export const CHAT_API_REPO_TOKEN = createToken<ChatApiRepository>('CHAT_API_REPO_TOKEN')
export const CHAT_DB_REPO_TOKEN = createToken<ChatDBRepository>('CHAT_DB_REPO_TOKEN')
