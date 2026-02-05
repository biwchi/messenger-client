import { createModule } from '@/shared/lib/di'
import { SearchStore } from '../search.store'

export const searchModule = createModule(({ bind }) => {
  bind(SearchStore).toSelf().inSingletonScope()
})
