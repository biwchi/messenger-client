import { CheckCheck, CheckIcon, ClockArrowUp, VolumeOff } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { Badge } from '@/shared/ui/badge'

interface ChatItemProps {
  label: string
  description?: string
  avatarUrl?: string
  date?: Date
  count?: number
  status?: 'read' | 'unread' | 'pending'
  isMuted?: boolean
  isOnline?: boolean

  onClick?: () => void
}

export function ChatItem({
  description,
  avatarUrl,
  label,
  date,
  count,
  status,
  isMuted,
  isOnline,
  onClick,
}: ChatItemProps) {
  return (
    <div
      className="flex w-full items-stretch p-2 gap-2"
      onClick={onClick}
    >
      <Avatar className="size-12.5 self-center">
        <AvatarImage src={avatarUrl} />
        <AvatarFallback>{label.charAt(0)}</AvatarFallback>
      </Avatar>

      <div className="flex-1 flex flex-col min-h-13.5 gap-0.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-0.5">
            <h3 className="text-sm font-medium">
              {label}
            </h3>

            {isMuted && <VolumeOff className="text-muted" />}
          </div>

          <div className="flex items-center gap-1">
            <div className="text-xs">
              {status === 'read' && <CheckCheck className="text-primary size-4" />}

              {status === 'unread' && (
                <CheckIcon className="text-muted-foreground size-4" />
              )}

              {status === 'pending' && <ClockArrowUp className="text-muted-foreground size-4" />}
            </div>

            <span className="text-xs text-muted-foreground">4:05 PM</span>
          </div>
        </div>

        <div className="flex gap-1 items-start flex-1 justify-between">
          <p className="text-xs text-muted-foreground flex-1 line-clamp-2">
            {description}
          </p>

          {count && <Badge className="self-end">{count}</Badge>}
        </div>
      </div>
    </div>
  )
}
