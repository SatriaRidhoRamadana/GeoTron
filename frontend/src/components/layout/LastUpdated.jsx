import { formatRelativeTime, formatDateTime } from '../../utils/format.js'

/**
 * Penanda waktu pada header.
 *
 * label = makna waktu yang dikirim halaman:
 * - 'Diperbarui' bila nilai berasal dari waktu pembaruan data backend.
 * - 'Diambil' bila nilai hanya waktu aplikasi mengambil data (React
 *   Query dataUpdatedAt). Jangan menampilkan waktu ambil data sebagai
 *   waktu pembaruan resmi MAGMA.
 */
export default function LastUpdated({ value, label = 'Diperbarui' }) {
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
      title={`${label}: ${formatDateTime(value)}`}
    >
      {label} {relative ?? formatDateTime(value)}
    </span>
  )
}
