import type { Token } from './create-token'
import { useInjection } from './di.provider'

type ExtractServiceType<S>
  = S extends Token<infer T>
  ? T
  : S extends new (...args: any[]) => infer T
  ? T
  : unknown

export function createModuleInjector<
  const T extends readonly (
    | Token<unknown>
    | (new (...args: any[]) => unknown)
  )[],
>(_providers: T) {
  return <S extends T[number]>(token: S): ExtractServiceType<S> => {
    return useInjection(token as any)
  }
}
