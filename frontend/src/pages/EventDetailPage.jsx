/**
 * Detail Kejadian (Tahap 4, kini memetakan field MAGMA Open API v2).
 *
 * Data: GET /events/{id} lewat backend Orang 1. Bagian atas merender field
 * resmi yang dikenal (judul, waktu, koordinat, magnitudo/kedalaman untuk
 * gempa, gunung api & tingkat aktivitas untuk letusan, foto resmi, dan teks
 * deskripsi/rekomendasi yang dirender sebagai teks polos — bukan HTML mentah).
 * Sisa field respons tampil di tabel 'Field respons lain' apa adanya.
 *
 * Tombol 'Lihat di Peta 3D' menuju /map?event={id}; tautan 'Sumber resmi'
 * membuka halaman MAGMA/Badan Geologi pada tab baru.
 */
import { Link, useParams } from 'react-router-dom'
import Page from '../components/layout/Page.jsx'
import { Card, CardHeader } from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import useEventDetail from '../hooks/useEventDetail.js'
import { hasCoordinates } from '../services/events.js'
import { formatDateTime, formatCoordinate, stripHtml } from '../utils/format.js'

/** Field backend + MAGMA yang sudah dirender eksplisit; sisanya tabel mentah. */
const KNOWN_KEYS = new Set([
  'id',
  'uuid',
  'judul',
  'title',
  'domain',
  'category',
  'type',
  'event_type',
  'nama_gunung_api',
  'code_ga',
  'gunung_api',
  'latitude',
  'lat',
  'longitude',
  'lng',
  'lon',
  'iso_datetime',
  'local_datetime',
  'local_date',
  'local_time',
  'issued_utc',
  'issued',
  'date',
  'time_zone',
  'zone',
  'updated_at',
  'updatedAt',
  'source_updated_at',
  'fetched_at',
  'magnitude',
  'kedalaman',
  'lokasi',
  'location',
  'kota_terdekat',
  'tingkat_aktivitas',
  'official_status',
  'source',
  'source_url',
  'description',
  'foto',
  'thumbnail',
  'deskripsi',
  'rekomendasi',
  'url',
  'detail_url',
  'share',
  'source_data',
  'success',
])

function InfoRow({ label, children }) {
  return (
    <div className="flex flex-col gap-1 border-t border-slate-800 py-2.5 first:border-t-0 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="w-48 shrink-0 text-xs uppercase tracking-wide text-slate-500">
        {label}
      </dt>
      <dd className="min-w-0 text-sm text-slate-100">{children}</dd>
    </div>
  )
}

function rawValueToString(value) {
  if (value === null || value === undefined) return '-'
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value)
  }
  try {
    const json = JSON.stringify(value)
    return json && json.length > 160 ? `${json.slice(0, 160)}...` : json
  } catch {
    return '[objek]'
  }
}

function RawFieldsTable({ raw }) {
  const entries = Object.entries(raw ?? {}).filter(
    ([key]) => !KNOWN_KEYS.has(key),
  )
  if (entries.length === 0) return null

  return (
    <Card className="mt-4">
      <CardHeader
        title="Field respons lain"
        description="Ditampilkan apa adanya dari respons backend untuk transparansi."
      />
      <dl>
        {entries.map(([key, value]) => (
          <InfoRow key={key} label={key}>
            <span className="break-words font-mono text-xs text-slate-300">
              {rawValueToString(value)}
            </span>
          </InfoRow>
        ))}
      </dl>
    </Card>
  )
}

function LongText({ label, html }) {
  const text = stripHtml(html)
  if (!text) return null
  return (
    <Card className="mt-4">
      <CardHeader title={label} description="Teks resmi, ditampilkan sebagai teks polos." />
      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
        {text}
      </p>
    </Card>
  )
}

export default function EventDetailPage() {
  const { eventId } = useParams()
  const { event, isLoading, isError, error, refetch } = useEventDetail(eventId)

  if (!eventId) {
    return (
      <Page title="Detail Kejadian" subtitle="Informasi resmi dari sumbernya">
        <EmptyState
          title="ID kejadian tidak tersedia"
          description="Buka detail dari daftar kejadian atau dari peta."
        />
      </Page>
    )
  }

  return (
    <Page
      title={event?.title ?? 'Detail Kejadian'}
      subtitle={event ? `ID ${String(event.id)}` : `ID ${eventId}`}
      lastUpdated={event?.updatedAt ?? undefined}
      lastUpdatedLabel={event?.updatedAt ? 'Diperbarui' : undefined}
    >
      {isLoading ? (
        <Card className="flex items-center gap-3 py-8">
          <Spinner />
          <span className="text-sm text-slate-300">
            Memuat detail kejadian dari backend...
          </span>
        </Card>
      ) : isError ? (
        <ErrorState
          title="Detail kejadian belum tersedia"
          message={error?.message}
          action={
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => refetch()}>
                Coba lagi
              </Button>
              <Link to="/events">
                <Button size="sm" variant="ghost">
                  Kembali ke daftar
                </Button>
              </Link>
            </div>
          }
        />
      ) : !event ? (
        <EmptyState
          title="Detail tidak dapat dibaca"
          description="Respons backend tidak berisi objek kejadian yang dikenali."
          action={
            <Link to="/events">
              <Button size="sm" variant="secondary">
                Kembali ke daftar
              </Button>
            </Link>
          }
        />
      ) : (
        <>
          <Card>
            <CardHeader
              title={event.title ?? `Kejadian ${String(event.id)}`}
              description="Informasi resmi kejadian dari MAGMA Indonesia melalui backend GeoTron."
              actions={
                <div className="flex flex-col items-end gap-1">
                  {event.domainLabel ? (
                    <Badge tone="info">{event.domainLabel}</Badge>
                  ) : (
                    <Badge tone="neutral">Tanpa kategori</Badge>
                  )}
                  {event.officialStatus ?? event.activityLevel ? (
                    <Badge tone="warning">
                      {event.officialStatus ?? event.activityLevel}
                    </Badge>
                  ) : null}
                </div>
              }
            />
            <dl>
              <InfoRow label="Waktu kejadian">
                {formatDateTime(event.occurredAt)}
              </InfoRow>
              <InfoRow label="Waktu pembaruan sumber">
                {event.updatedAt ? formatDateTime(event.updatedAt) : '-'}
              </InfoRow>
              <InfoRow label="Status resmi">
                {event.officialStatus ?? event.activityLevel ?? '-'}
              </InfoRow>
              {event.volcanoName ? (
                <InfoRow label="Gunung api">{event.volcanoName}</InfoRow>
              ) : null}
              {event.magnitude !== null && event.magnitude !== undefined ? (
                <InfoRow label="Magnitudo (SR)">{String(event.magnitude)}</InfoRow>
              ) : null}
              {event.kedalaman !== null && event.kedalaman !== undefined ? (
                <InfoRow label="Kedalaman (km)">{String(event.kedalaman)}</InfoRow>
              ) : null}
              {event.lokasi || event.kotaTerdekat ? (
                <InfoRow label="Lokasi">
                  {[event.kotaTerdekat, event.lokasi].filter(Boolean).join(' · ')}
                </InfoRow>
              ) : null}
              <InfoRow label="Koordinat">
                {hasCoordinates(event)
                  ? formatCoordinate(event.latitude, event.longitude)
                  : '-'}
              </InfoRow>
              <InfoRow label="Sumber data">
                MAGMA Indonesia (PVMBG), via backend internal GeoTron
              </InfoRow>
            </dl>

            {event.photoUrl ? (
              <img
                src={event.photoUrl}
                alt="Foto resmi kejadian"
                className="mt-4 max-h-96 w-full rounded-card border border-slate-800 object-contain"
                loading="lazy"
              />
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2">
              <Link to={`/map?event=${encodeURIComponent(event.id)}`}>
                <Button size="sm">Lihat di Peta 3D</Button>
              </Link>
              {hasCoordinates(event) ? (
                <Link to={`/spatial?event=${encodeURIComponent(event.id)}`}>
                  <Button size="sm" variant="secondary">
                    Konteks lokasi
                  </Button>
                </Link>
              ) : null}
              {event.sourceUrl ? (
                <a href={event.sourceUrl} target="_blank" rel="noreferrer">
                  <Button size="sm" variant="secondary">
                    Sumber resmi (MAGMA)
                  </Button>
                </a>
              ) : null}
              <Link to="/events">
                <Button size="sm" variant="ghost">
                  Kembali ke daftar
                </Button>
              </Link>
            </div>
          </Card>

          <LongText
            label="Deskripsi kejadian"
            html={event.raw?.deskripsi ?? event.description}
          />
          <LongText label="Rekomendasi resmi" html={event.raw?.rekomendasi} />

          <RawFieldsTable raw={event.raw} />
        </>
      )}
    </Page>
  )
}
