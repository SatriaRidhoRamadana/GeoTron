/**
 * Card dasar beserta header opsional.
 *
 * Card:        permukaan panel untuk konten apa pun.
 * CardHeader:  judul + deskripsi kecil + slot actions di kanan.
 */

export function Card({ className = '', children }) {
  return <section className={`panel p-4 ${className}`}>{children}</section>
}

export function CardHeader({ title, description, actions = null }) {
  return (
    <header className="mb-3 flex items-start justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold text-slate-100">{title}</h2>
        {description ? (
          <p className="mt-0.5 text-xs text-slate-400">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </header>
  )
}
