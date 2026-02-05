export interface User {
  id: string
  firstName: string | null
  lastName: string | null
  username: string | null
}

export interface AuthPhoneVerificationDto {
  phone: string
  countryCode: string
}

export interface AuthTokensResponse {
  accessToken: string
  refreshToken: string
}

export interface SendCodeResultDto {
  retryAt: string
}

export interface AuthVerifyCodePayload extends AuthPhoneVerificationDto {
  code: number
}

export interface AuthRepository {
  getUser: () => Promise<User>
  sendCode: (payload: AuthPhoneVerificationDto) => Promise<SendCodeResultDto>
  verifyCode: (payload: AuthVerifyCodePayload) => Promise<AuthTokensResponse>
  refresh: (payload: { refreshToken: string }) => Promise<AuthTokensResponse>
}
