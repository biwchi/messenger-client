import type { Container, GetOptions, ServiceIdentifier } from 'inversify'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { createDi } from '../react/create-di'

const { Injector, useDi } = createDi<Container>()

interface DiProviderProps {
  children: ReactNode
  container: Container
}

export function DiProvider({ children, container }: DiProviderProps) {
  return <Injector value={container}>{children}</Injector>
}

export function useInjection<T>(
  token: ServiceIdentifier<T>,
  options?: GetOptions,
): T {
  const container = useDi()
  const [service] = useState(() => container.get(token, options))

  return service
}
