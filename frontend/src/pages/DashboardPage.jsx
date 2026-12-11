/**
 * Dashboard GeoTron — berbasis data backend (Orang 1, proxy MAGMA v2).
 *
 * Alur data: useEvents(filters) -> services/events.fetchEvents ->
 * GET {VITE_API_BASE_URL}/events. Semua angka dan daftar di sini
 * diturunkan dari respons nyata; tidak ada data dummy.
 *
 * Label jujur yang dipertahankan:
 * - meta.fetched_at adalah WAKTU BACKEND MENGAMBIL DATA, ditampilkan
 *   dengan label 'Diambil' — bukan klaim waktu pembaruan MAGMA.
 * - cache === 'stale' diberi badge 'cache lama' secara eksplisit,
 *   tidak disebut real-time.
 * - Ringkasan jumlah per jenis hanya menghitung data yang sedang
 *   dimuat pada respons ini, dinyatakan demikian pada kartu.
 * - official_status null tidak menghasilkan badge status buatan.
 */
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/layout/Page.jsx'
import { Card, CardHeader } from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import MapPanel from '../components/map/MapPanel.jsx'
import EventListItem from '../components/events/EventListItem.jsx'
import useEvents from '../hooks/useEvents.js'
import { hasCoordinates } from '../services/events.js'

const RECENT_COUNT = 10

const TYPE_FILTERS = [
  { value: '', label: 'Semua jenis' },
  { value: 'eruption', label: 'Letusan Gunung Api' },
  { value: 'earthquake', label: 'Gempa Bumi' },
  { value: 'ground_movement', label: 'Gerakan Tanah' },
]

function StatCard({ label, value, hint }) {
  return (
    <Card className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <span className="text-2xl font-semibold text-slate-100">{value}</span>
      {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
    </Card>
  )
}

export default function DashboardPage() {
  // Kontrol filter; hanya parameter yang benar-benar dipakai yang dikirim
  // ke backend (event_type, search) sesuai kontrak Orang 1.
  const [eventType, setEventType] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  // Debounce ringan untuk pencarian agar tidak membebani backend.
  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(searchInput), 400)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  const filters = useMemo(() => {
    const next = {}
    if (eventType) next.event_type = eventType
    if (search) next.search = search
    return next
  }, [eventType, search])

  const {
    events,
    meta,
    isLoading,
    isError,
    error,
    refetch,
  } = useEvents(filters)

  const mappableEvents = useMemo(
    () => events.filter(hasCoordinates),
    [events],
  )

  const counts = useMemo(() => {
    const byType = { eruption: 0, earthquake: 0, ground_movement: 0, other: 0 }
    for (const event of events) {
      if (event.domain in byType) byType[event.domain] += 1
      else if (event.domainLabel) byType.other += 1
    }
    return byType
  }, [events])

  const staleCache = meta?.cache === 'stale'

  return (
    <Page
      title="Dashboard"
      subtitle="Ringkasan kejadian geologi dari MAGMA Indonesia"
      lastUpdated={isLoading ? null : (meta?.fetched_at ?? undefined)}
      lastUpdatedLabel="Diambil"
    >
      {isLoading ? (
        <Card className="flex items-center gap-3 py-8">
          <Spinner />
          <span className="text-sm text-slate-300">
            Memuat data kejadian dari backend...
          </span>
        </Card>
      ) : isError ? (
        <ErrorState
          title="Data dashboard belum tersedia"
          message={error?.message}
          action={
            <Button size="sm" variant="secondary" onClick={() => refetch()}>
              Coba lagi
            </Button>
          }
        />
      ) : events.length === 0 ? (
        <EmptyState
          title="Belum ada data kejadian"
          description={
            search || eventType
              ? 'Tidak ada kejadian yang cocok dengan filter ini. Coba ubah filter atau reset pencarian.'
              : 'Backend merespons tanpa isi. Dashboard akan terisi otomatis saat backend mengirim data MAGMA.'
          }
          action={
            search || eventType ? (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setEventType('')
                  setSearchInput('')
                  setSearch('')
                }}
              >
                Reset filter
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="grid gap-4">
          {/* Ringkasan per jenis — hanya dari data yang sedang dimuat */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Kejadian dimuat"
              value={events.length}
              hint="Jumlah item pada respons backend yang sedang dimuat."
            />
            <StatCard
              label="Letusan Gunung Api"
              value={counts.eruption}
              hint="Berdasarkan data yang sedang dimuat."
            />
            <StatCard
              label="Gempa Bumi"
              value={counts.earthquake}
              hint="Berdasarkan data yang sedang dimuat."
            />
            <StatCard
              label="Gerakan Tanah"
              value={counts.ground_movement}
              hint="Berdasarkan data yang sedang dimuat."
            />
          </div>

          {/* Kejadian terbaru + filter jenis & pencarian */}
          <Card>
            <CardHeader
              title="Kejadian Terbaru"
              description="Dari respons backend; waktu yang ditampilkan adalah waktu kejadian."
              actions={
                <div className="flex flex-wrap items-center gap-2">
                  {meta?.cache ? (
                    staleCache ? (
                      <Badge tone="warning">Cache lama (stale)</Badge>
                    ) : (
                      <Badge tone="neutral">Cache: {String(meta.cache)}</Badge>
                    )
                  ) : null}
                  {meta?.has_more ? (
                    <Badge tone="info">Ada halaman lanjut</Badge>
                  ) : null}
                </div>
              }
            />

            <div className="mb-4 grid gap-3 md:grid-cols-2">
              <label className="block" htmlFor="dashboard-type">
                <span className="mb-1 block text-xs font-medium text-slate-400">
                  Filter jenis kejadian
                </span>
                <select
                  id="dashboard-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-surface px-3 py-2 text-sm text-slate-100 focus:border-accent focus:outline-none"
                >
                  {TYPE_FILTERS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <Input
                id="dashboard-search"
                type="search"
                label="Cari kejadian"
                placeholder="Judul atau lokasi..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>

            <ul>
              {events.slice(0, RECENT_COUNT).map((event) => (
                <EventListItem key={String(event.id)} event={event} />
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Menampilkan hingga {Math.min(RECENT_COUNT, events.length)} dari{' '}
                {events.length} kejadian pada respons ini.
              </p>
              <Link
                to="/events"
                className="shrink-0 text-xs font-medium text-accent hover:underline"
              >
                Lihat semua di Event Explorer
              </Link>
            </div>
          </Card>

          {/* Preview peta */}
          <Card>
            <CardHeader
              title="Preview Peta 3D"
              description="Slot integrasi modul CesiumJS (Orang 2); kejadian berkoordinat siap dikirim melalui props."
              actions={
                <Link
                  to="/map"
                  className="text-xs font-medium text-accent hover:underline"
                >
                  Buka peta
                </Link>
              }
            />
            <MapPanel events={mappableEvents} height="40vh" />
          </Card>
        </div>
      )}
    </Page>
  )
}
