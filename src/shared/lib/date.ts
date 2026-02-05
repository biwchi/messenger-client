import dayjs from 'dayjs'

export function formatDistanceToNow(date: Date): string {
  const now = dayjs()
  const input = dayjs(date)
  let seconds = Math.max(0, now.diff(input, 'second'))

  if (seconds < 60) {
    return `${seconds}s`
  }
  let minutes = Math.floor(seconds / 60)
  seconds = seconds % 60
  if (minutes < 60) {
    if (seconds === 0) {
      return `${minutes}m`
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}m`
  }
  const hours = Math.floor(minutes / 60)
  minutes = minutes % 60
  if (minutes === 0) {
    return `${hours}h`
  }
  return `${hours}:${minutes.toString().padStart(2, '0')}h`
}
