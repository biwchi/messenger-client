export const MESSAGES_FETCH_LIMIT_BY_PLATFORM = {
  mobile: 20,
  desktop: 50,
  hardMax: 100,
} as const

export type Platform = 'mobile' | 'desktop'
