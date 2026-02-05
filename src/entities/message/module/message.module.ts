import { createModule } from '@/shared/lib/di'
import { MessageStore } from '../message.store'
import {
  MESSAGE_API_REPO_TOKEN,
  MESSAGE_LOCAL_DB_REPO_TOKEN,
  MessageApi,
  MessageLocalDB,
} from '../repository'

export const messageModule = createModule(({ bind }) => {
  bind(MessageStore).toSelf().inSingletonScope()
  bind(MESSAGE_API_REPO_TOKEN).to(MessageApi).inSingletonScope()
  bind(MESSAGE_LOCAL_DB_REPO_TOKEN).to(MessageLocalDB).inSingletonScope()
})
