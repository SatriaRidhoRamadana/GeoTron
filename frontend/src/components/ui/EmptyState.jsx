/**
 * State kosong: data berhasil dimuat namun tidak ada isinya.
 *
 * Props:
 * - title: pesan utama.
 * - description: penjelasan tambahan opsional.
 * - action: elemen React opsional (mis. tombol reset filter).
 */
import { Card } from './Card.jsx'

export default function EmptyState({ title, description, action = null }) {
  return (
    <Card className="flex flex-col items-center gap-2 py-10 text-center">
      <svg
        className="h-8 w-8 text-slate-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17.25v1.007a2.25 2.25 0 0 1-1.295 2.033L6 21h12l-1.705-.71A2.25 2.25 0 0 1 15 18.257V17.25m6-9V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v.75m18 0v9a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15.75v-9m18 0H3"
        />
      </svg>
      <p className="text-sm font-medium text-slate-200">{title}</p>
      {description ? (
        <p className="max-w-sm text-xs text-slate-400">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </Card>
  )
}
