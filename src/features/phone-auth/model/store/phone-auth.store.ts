import type { AuthPhoneVerificationDto, AuthRepository, AuthVerifyCodePayload } from '@/entities/auth/repository'
import type { HttpError } from '@/shared/api'
import { action, atom, computed, withAsync, withCallHook, wrap } from '@reatom/core'
import { inject, injectable } from 'inversify'
import { AUTH_REPO_TOKEN } from '@/entities/auth/module'
import { formatDistanceToNow } from '@/shared/lib/date'

@injectable()
export class PhoneAuthStore {
  constructor(
    @inject(AUTH_REPO_TOKEN)
    private readonly authRepository: AuthRepository,
  ) { }

  private lastCodeSentToPhone = atom<string | null>(null)
  private retryAt = atom<Date | null>(null)

  private canResendCode = computed(() => {
    const retryAt = this.retryAt()
    return retryAt ? retryAt.getTime() > Date.now() : true
  })

  public retryAtFormatted = computed(() => {
    const retryAt = this.retryAt()
    return retryAt && formatDistanceToNow(retryAt)
  })

  public sendCode = action(async (payload: AuthPhoneVerificationDto) => {
    if (this.lastCodeSentToPhone() === payload.phone) {
      return
    }

    await this.authRepository.sendCode({
      phone: payload.phone,
      countryCode: payload.countryCode,
    })
    this.retryAt.set(null)
  }, 'auth:send-code').extend(
    withAsync<HttpError>(),
    (target) => {
      target.onFulfill.extend(withCallHook(({ params: [payload] }) => {
        this.lastCodeSentToPhone.set(payload.phone)
      }))

      return target
    },
  )

  public resendCode = action(async (payload: AuthPhoneVerificationDto) => {
    if (!this.canResendCode()) {
      return
    }

    const result = await this.authRepository.sendCode(payload)

    this.retryAt.set(new Date(result.retryAt))
  }, 'auth:resend-code').extend(
    withAsync<HttpError>(),
  )

  public verifyCode = action(async (payload: AuthVerifyCodePayload) => {
    const tokens = await wrap(this.authRepository.verifyCode(payload))

    this.retryAt.set(null)
    this.lastCodeSentToPhone.set(null)

    return tokens
  }, 'auth:verify-code').extend(withAsync<HttpError>())
}
