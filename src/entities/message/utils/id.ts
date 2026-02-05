let __messageTempId = 0

export function getTempMessageId() {
  return __messageTempId--
}
