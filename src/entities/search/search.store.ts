import { action, atom } from '@reatom/core'
import { injectable } from 'inversify'

@injectable()
export class SearchStore {
  constructor() { }

  public searchQuery = atom<string>('')
  public isSearching = atom<boolean>(false)

  public resetSearch = action(() => {
    this.searchQuery.set('')
    this.isSearching.set(false)
  }, 'search:reset')
}
