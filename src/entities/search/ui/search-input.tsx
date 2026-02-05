import { reatomComponent } from '@reatom/react'
import { Search, XCircle } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '@/shared/lib/utils'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/shared/ui/input-group'
import { useSearchService } from '../search.injector'

export const SearchInput = reatomComponent(() => {
  const {
    searchStore: { searchQuery, isSearching, resetSearch },
  } = useSearchService()

  const inputRef = useRef<HTMLInputElement>(null)

  function handleReset() {
    resetSearch()
    inputRef.current?.blur()
  }

  return (
    <InputGroup>
      <InputGroupAddon>
        <Search size={16} />
      </InputGroupAddon>

      <InputGroupInput
        ref={inputRef}
        placeholder="Search"
        value={searchQuery()}
        onChange={e => searchQuery.set(e.target.value)}
        onBlur={() => isSearching.set(false)}
        onFocus={() => isSearching.set(true)}
      />

      <InputGroupAddon
        className={cn('hidden', isSearching() && 'block')}
        align="inline-end"
      >
        <InputGroupButton
          onPointerDown={e => e.preventDefault()}
          onClick={handleReset}
        >
          <XCircle size={16} />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
})
