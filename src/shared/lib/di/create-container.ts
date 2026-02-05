import type { ContainerOptions } from 'inversify'
import { Container } from 'inversify'

export function createContainer(load: (container: Container) => void, options?: ContainerOptions) {
  const container = new Container(options)
  load(container)
  return container
}
