/**
 * Header aplikasi: judul halaman aktif, status koneksi, waktu pembaruan.
 *
 * Props:
 * - title: judul halaman (wajib).
 * - subtitle: deskripsi singkat halaman (opsional).
 * - lastUpdated: waktu data terakhir (opsional; string/Date/ISO).
 * - onOpenSidebar: dipakai di layar kecil untuk membuka drawer navigasi.
 */
import ConnectionBadge from './ConnectionBadge.jsx'
import LastUpdated from './LastUpdated.jsx'

export default function Header({
  title,
  subtitle,
  lastUpdated,
  lastUpdatedLabel,
  onOpenSidebar,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-surface/90 px-4 py-3 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        {onOpenSidebar ? (
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Buka menu navigasi"
            className="rounded-md p-1.5 text-slate-300 hover:bg-slate-800 md:hidden"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        ) : null}

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-semibold text-slate-100">
            {title}
          </h1>
          {subtitle ? (
            <p className="truncate text-xs text-slate-400">{subtitle}</p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <LastUpdated value={lastUpdated} label={lastUpdatedLabel} />
          <ConnectionBadge />
        </div>
      </div>
    </header>
  )
}
