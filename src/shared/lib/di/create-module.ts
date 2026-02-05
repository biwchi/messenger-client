import type { ContainerModuleLoadOptions } from 'inversify'
import { ContainerModule } from 'inversify'

export function createModule(load: (options: ContainerModuleLoadOptions) => void) {
  return new ContainerModule(load)
}
