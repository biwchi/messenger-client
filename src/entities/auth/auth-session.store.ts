import type { AuthRepository } from './repository'
import { action, atom, computed, withLocalStorage, wrap } from '@reatom/core'
import { inject, injectable } from 'inversify'
import { httpClient } from '@/shared/api'
import { setWsToken } from '@/shared/ws'
import { AUTH_REPO_TOKEN } from './module/tokens'

@injectable()
export class AuthSessionStore {
  constructor(
    @inject(AUTH_REPO_TOKEN)
    private readonly authRepository: AuthRepository,
  ) {
    this.accessToken.subscribe((access) => {
      if (access) {
        httpClient.setToken(access)
        setWsToken(access)
      }
      else {
        setWsToken(null)
      }
    })

    httpClient.setRefreshFn(this.refresh.bind(this))
  }

  private user = atom<{ id: number } | null>(null)
  private accessToken = atom<string | null>(null)
  private refreshToken = atom<string | null>(null).extend(
    withLocalStorage({ key: 'auth:token' }),
  )

  public isAuthenticated = computed(() => this.accessToken() || this.refreshToken())

  public refresh = action(async () => {
    const token = this.refreshToken()

    if (!token) {
      throw new Error('Unauthorized')
    }

    try {
      const tokens = await wrap(
        this.authRepository.refresh({ refreshToken: token }),
      )

      this.accessToken.set(tokens.accessToken)
      this.refreshToken.set(tokens.refreshToken)
    }
    catch (error) {
      this.accessToken.set(null)
      this.refreshToken.set(null)

      throw error
    }
  }, 'auth:refresh')

  public initializeUser = action(async () => {
    const user = await wrap(this.authRepository.getUser())

    this.user.set(user)
  }, 'auth:initialize-user')

  public setTokens = action((tokens: { accessToken: string, refreshToken: string }) => {
    this.accessToken.set(tokens.accessToken)
    this.refreshToken.set(tokens.refreshToken)
  }, 'auth:set-tokens')

  public getUser() {
    return this.user()
  }

  public getUserOrThrow() {
    const user = this.user()

    if (!user) {
      throw new Error('User used when it\'s not initialized')
    }

    return user
  }
}
