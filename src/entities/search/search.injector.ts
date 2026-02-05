import type { SearchStore } from './search.store'
import { createDi } from '@/shared/lib/react/create-di'

interface SearchDeps {
  searchStore: SearchStore
}

export const { Injector: SearchInjector, useDi: useSearchService } = createDi<SearchDeps>()
