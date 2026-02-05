import type { Atom } from '@reatom/core'
import type { AuthVerifyCodePayload } from '@/entities/auth/repository'
import type { HttpError } from '@/shared/api'
import { action, computed, wrap } from '@reatom/core'
import { inject, injectable } from 'inversify'
import { AuthSessionStore } from '@/entities/auth/auth-session.store'
import { PhoneAuthStore } from '../store'

@injectable()
export class CompletePhoneAuthCommand {
  public error: Atom<HttpError | undefined>

  constructor(
    @inject(PhoneAuthStore)
    private readonly phoneAuthStore: PhoneAuthStore,
    @inject(AuthSessionStore)
    private readonly authSessionStore: AuthSessionStore,
  ) {
    this.error = this.phoneAuthStore.verifyCode.error
  }

  public execute = action(async (payload: AuthVerifyCodePayload) => {
    const tokens = await wrap(this.phoneAuthStore.verifyCode(payload))
    this.authSessionStore.setTokens(tokens)
  })

  public pending = computed(() => this.phoneAuthStore.verifyCode.pending())
}
