import { authModule } from '@/entities/auth/module'
import { chatModule } from '@/entities/chat/module'
import { searchModule } from '@/entities/search/module'
import { phoneAuthModule } from '@/features/phone-auth/module'
import { createContainer } from '@/shared/lib/di'
import { appModule } from '../app.module'
import { messageModule } from '@/entities/message/module'

export const appContainer = createContainer(container => (
  container.load(appModule),
  container.load(authModule),
  container.load(phoneAuthModule),
  container.load(chatModule),
  container.load(searchModule),
  container.load(messageModule),
))
