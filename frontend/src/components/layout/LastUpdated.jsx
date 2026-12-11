import { formatRelativeTime, formatDateTime } from '../../utils/format.js'

/**
 * Penanda waktu pembaruan data (nilai berasal dari data backend, bukan
 * dikarang frontend). Tanpa nilai, tampil 'Belum ada data'.
 */
export default function LastUpdated({ value }) {
  if (!value) {
    return (
      <span className="hidden text-xs text-slate-500 sm:inline">
        Belum ada data
      </span>
    )
  }
  const relative = formatRelativeTime(value)
  return (
    <span
      className="hidden text-xs text-slate-400 sm:inline"
      title={`Diperbarui: ${formatDateTime(value)}`}
    >
      Diperbarui {relative ?? formatDateTime(value)}
    </span>
  )
}
