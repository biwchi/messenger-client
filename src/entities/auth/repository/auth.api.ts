import type { AuthPhoneVerificationDto, AuthRepository, AuthTokensResponse, SendCodeResultDto, User } from './types'
import { httpClient } from '@/shared/api'

export class AuthApi implements AuthRepository {
  public sendCode(payload: AuthPhoneVerificationDto) {
    return httpClient.post<SendCodeResultDto>('/auth/send-code', { data: payload })
  }

  public verifyCode(payload: AuthPhoneVerificationDto & { code: number }): Promise<{
    accessToken: string
    refreshToken: string
  }> {
    return httpClient.post<AuthTokensResponse>('/auth/verify-code', { data: payload })
  }

  public refresh(payload: { refreshToken: string }): Promise<{
    accessToken: string
    refreshToken: string
  }> {
    return httpClient.post<AuthTokensResponse>('/auth/refresh', {
      data: payload,
      ignoreRefresh: true,
    })
  }

  public getUser(): Promise<User> {
    return httpClient.get<User>('/auth/me')
  }
}
