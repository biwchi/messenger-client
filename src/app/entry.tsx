import type { ReactNode } from 'react'
import { reatomComponent } from '@reatom/react'
import { useEffect } from 'react'
import { AuthSessionStore } from '@/entities/auth/auth-session.store'
import { createModuleInjector } from '@/shared/lib/di'
import { Login } from '@/widgets/login/ui'

interface EntryProps {
  children: ReactNode
}

const inject = createModuleInjector([
  AuthSessionStore,
])

export const Entry = reatomComponent(({ children }: EntryProps) => {
  const authSessionStore = inject(AuthSessionStore)

  useEffect(() => {
    authSessionStore.initializeUser()
  }, [])

  if (authSessionStore.isAuthenticated()) {
    return children
  }

  return (
    <Login />
  )
})
