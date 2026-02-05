import type { Platform } from './model/config'
import { atom, computed, withLocalStorage } from '@reatom/core'
import { injectable } from 'inversify'
import { MESSAGES_FETCH_LIMIT_BY_PLATFORM } from './model/config'

@injectable()
export class AppStore {
  constructor() { }

  private platform = atom<Platform>('desktop')
  private sync = atom({
    lastSeq: null as number | null,
  }).extend(withLocalStorage({ key: 'app:sync-state' }))

  public getLastSyncSeq = computed(() => this.sync().lastSeq)

  public chatMessagesLimit = computed(() => MESSAGES_FETCH_LIMIT_BY_PLATFORM[this.platform()])
}
