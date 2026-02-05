import type { AuthRepository } from '../repository'
import { createToken } from '@/shared/lib/di'

export const AUTH_REPO_TOKEN = createToken<AuthRepository>('AUTH_REPO_TOKEN')
