import { reatomComponent } from '@reatom/react'
import { ChatStore } from '@/entities/chat'
import { createModuleInjector } from '@/shared/lib/di'
import { Chat } from '@/widgets/chat/ui'
import { Sidebar } from '@/widgets/sidebar/ui'
import { Entry } from './entry'
import { Init } from './init'
import './index.css'

const inject = createModuleInjector([
  ChatStore,
])

export const App = reatomComponent(() => {
  const chatStore = inject(ChatStore)

  return (
    <Entry>
      <Init>
        <div className="flex">
          <Sidebar />
          {chatStore.isChatViewOpen() ? <Chat /> : <span>Select a chat</span>}
        </div>
      </Init>
    </Entry>
  )
})
