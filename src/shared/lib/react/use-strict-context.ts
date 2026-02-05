import type { Context } from 'react'
import { useContext } from 'react'

export function useStrictContext<T>(context: Context<T | null>): T {
  const value = useContext(context)

  if (value === null) {
    throw new Error('Пустое значение контекста')
  }

  return value
}
