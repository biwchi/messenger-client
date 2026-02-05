import { createModule } from '@/shared/lib/di'
import { AuthSessionStore } from '../auth-session.store'
import { AuthApi } from '../repository'
import { AUTH_REPO_TOKEN } from './tokens'

export const authModule = createModule(({ bind }) => {
  bind(AUTH_REPO_TOKEN).to(AuthApi).inSingletonScope()
  bind(AuthSessionStore).toSelf().inSingletonScope()
})
