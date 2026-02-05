import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { LoadChatList } from '@/features/chat-list/model'
import { createModuleInjector } from '@/shared/lib/di'
import { initWsListeners } from '@/shared/ws'

const inject = createModuleInjector([
  LoadChatList,
])

export function Init({ children }: { children: ReactNode }) {
  const loadChatList = inject(LoadChatList)

  async function init() {
    await loadChatList.execute()

    initWsListeners()
  }

  useEffect(() => {
    init()
  }, [])

  return <>{children}</>
}
