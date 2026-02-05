export interface WsServerEvent<T extends string, Data = unknown> {
  type: T
  data: Data
}
