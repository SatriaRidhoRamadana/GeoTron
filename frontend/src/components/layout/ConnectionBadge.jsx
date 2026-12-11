import Badge from '../ui/Badge.jsx'
import useOnlineStatus from '../../hooks/useOnlineStatus.js'

/** Badge status koneksi perangkat: Online / Offline. */
export default function ConnectionBadge() {
  const online = useOnlineStatus()
  return (
    <Badge tone={online ? 'success' : 'warning'}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          online ? 'bg-emerald-400' : 'bg-amber-400'
        }`}
        aria-hidden="true"
      />
      {online ? 'Online' : 'Offline'}
    </Badge>
  )
}
