/**
 * State error: permintaan data gagal.
 *
 * Props:
 * - title: pesan utama, default umum.
 * - message: detail error (teks dari ApiError / Error).
 * - action: elemen React opsional (mis. tombol coba lagi).
 */
import { Card } from './Card.jsx'

export default function ErrorState({
  title = 'Gagal memuat data',
  message,
  action = null,
}) {
  return (
    <Card className="border-rose-900/60">
      <div className="flex items-start gap-3">
        <svg
          className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
          />
        </svg>
        <div>
          <p className="text-sm font-medium text-rose-200">{title}</p>
          {message ? (
            <p className="mt-1 text-xs text-slate-400">{message}</p>
          ) : null}
          {action ? <div className="mt-3">{action}</div> : null}
        </div>
      </div>
    </Card>
  )
}
