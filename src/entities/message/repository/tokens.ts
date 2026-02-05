import type { MessageLocalDBRepository, MessageRepository } from './types'
import { createToken } from '@/shared/lib/di'

export const MESSAGE_API_REPO_TOKEN = createToken<MessageRepository>('MESSAGE_API_REPO_TOKEN')
export const MESSAGE_LOCAL_DB_REPO_TOKEN = createToken<MessageLocalDBRepository>('MESSAGE_LOCAL_DB_REPO_TOKEN')
