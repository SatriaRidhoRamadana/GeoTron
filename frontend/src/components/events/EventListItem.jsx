/**
 * Baris kejadian untuk daftar (dipakai dashboard dan Event Explorer).
 * Semua isi berasal dari event ternormalisasi:
 * - jenis (badge domain), judul (tautan ke detail memakai id namespaced),
 * - lokasi (location resmi, fallback koordinat, fallback '-'),
 * - waktu kejadian (bukan waktu pembaruan sumber),
 * - status resmi bila official_status tersedia (null tidak dirender),
 * - tautan sumber resmi bila source_url tersedia.
 * Baris memakai div (bukan Link) agar tautan detail dan tautan sumber
 * tidak bersarang secara ilegal.
 */
import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'
import { formatDateTime, formatCoordinate } from '../../utils/format.js'
import { hasCoordinates } from '../../services/events.js'

export default function EventListItem({ event }) {
  const locationText = event.lokasi
    ?? (hasCoordinates(event)
      ? formatCoordinate(event.latitude, event.longitude)
      : null)

  return (
    <li className="border-t border-slate-800 first:border-t-0">
      <div className="flex flex-col gap-2 px-1 py-3 transition-colors hover:bg-slate-800/40 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <Link
            to={`/events/${encodeURIComponent(event.id)}`}
            className="truncate text-sm font-medium text-slate-100 hover:text-accent"
          >
            {event.title ?? `Kejadian ${event.id}`}
          </Link>
          <p className="mt-0.5 text-xs text-slate-500">
            {formatDateTime(event.occurredAt)}
            {locationText ? ` · ${locationText}` : ' · lokasi tidak tersedia'}
          </p>
          {event.sourceUrl ? (
            <a
              href={event.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-accent hover:underline"
            >
              Sumber resmi{event.sourceName ? ` (${event.sourceName})` : ''}
            </a>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          {event.category ? (
            <Badge tone="info">{event.category}</Badge>
          ) : (
            <Badge tone="neutral">Tanpa kategori</Badge>
          )}
          {event.officialStatus ? (
            <Badge tone="warning">{event.officialStatus}</Badge>
          ) : null}
        </div>
      </div>
    </li>
  )
}
