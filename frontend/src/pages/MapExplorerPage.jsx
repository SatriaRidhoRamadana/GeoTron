/**
 * 3D Map Explorer (Tahap 5, sisi UI).
 *
 * Kontrak integrasi dengan modul CesiumJS (Orang 2) lewat MapPanel:
 * - events:            daftar kejadian berkoordinat untuk marker.
 * - selectedEventId:    marker yang sedang dipilih (disorot).
 * - focusEvent:         event yang kameranya harus dituju (flyTo).
 * - onSelectEvent:      dipanggil saat marker dipilih dari peta; di sisi
 *                       UI kita sinkronkan ke query param ?event= agar
 *                       status peta dapat dibagikan lewat URL.
 *
 * Modul Orang 2 belum terhubung, jadi MapPanel masih menampilkan slot
 * integrasi; interaksi pemilihan di bawah sudah berfungsi nyata.
 */
import { Link, useSearchParams } from 'react-router-dom'
import Page from '../components/layout/Page.jsx'
import MapPanel from '../components/map/MapPanel.jsx'
import { Card, CardHeader } from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import useEvents from '../hooks/useEvents.js'
import { hasCoordinates } from '../services/events.js'
import { formatDateTime, formatCoordinate } from '../utils/format.js'

export default function MapExplorerPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { events, isLoading, isError, error, refetch, dataUpdatedAt } =
    useEvents()

  const selectedId = searchParams.get('event')
  const mappableEvents = events.filter(hasCoordinates)
  const selectedEvent =
    (selectedId && events.find((event) => String(event.id) === selectedId)) ||
    null

  // Kejadian yang dipilih dari panel peta juga disinkronkan ke URL.
  const handleSelectEvent = (event) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('event', String(event.id))
        return next
      },
      { replace: true },
    )
  }

  return (
    <Page
      title="Peta 3D"
      subtitle="Eksplorasi lokasi kejadian pada peta Indonesia"
      lastUpdated={isLoading ? null : dataUpdatedAt}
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
          title="Data peta belum tersedia"
          message={error?.message}
          action={
            <Button size="sm" variant="secondary" onClick={() => refetch()}>
              Coba lagi
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
          <div className="order-2 lg:order-1">
            <MapPanel
              events={mappableEvents}
              selectedEventId={selectedId}
              focusEvent={selectedEvent}
              onSelectEvent={handleSelectEvent}
              height="70vh"
            />
          </div>

          <div className="order-1 flex flex-col gap-4 lg:order-2">
            {/* Panel konteks kejadian terpilih */}
            <Card>
              <CardHeader
                title="Kejadian Terpilih"
                description={
                  selectedEvent
                    ? 'Kamera akan menuju lokasi ini saat modul peta aktif.'
                    : 'Pilih kejadian dari daftar di bawah.'
                }
              />
              {selectedEvent ? (
                <div className="flex flex-col gap-3">
                  <p className="text-sm font-medium text-slate-100">
                    {selectedEvent.title ?? `Kejadian ${selectedEvent.id}`}
                  </p>
                  <dl className="text-xs text-slate-400">
                    <div>
                      Waktu:{' '}
                      <span className="text-slate-200">
                        {formatDateTime(selectedEvent.occurredAt)}
                      </span>
                    </div>
                    <div>
                      Koordinat:{' '}
                      <span className="font-mono text-slate-200">
                        {hasCoordinates(selectedEvent)
                          ? formatCoordinate(
                              selectedEvent.latitude,
                              selectedEvent.longitude,
                            )
                          : '-'}
                      </span>
                    </div>
                  </dl>
                  <Link
                    to={`/events/${encodeURIComponent(selectedEvent.id)}`}
                    className="text-xs font-medium text-accent hover:underline"
                  >
                    Buka detail kejadian
                  </Link>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Belum ada kejadian yang dipilih.
                </p>
              )}
            </Card>

            {/* Panel pemilihan kejadian */}
            <Card>
              <CardHeader
                title="Pilih Kejadian"
                description={`${mappableEvents.length} kejadian berkoordinat siap dikirim ke modul peta.`}
              />
              {mappableEvents.length === 0 ? (
                <EmptyState
                  title="Belum ada kejadian berkoordinat"
                  description="Marker peta memerlukan data koordinat dari backend."
                />
              ) : (
                <ul className="max-h-[40vh] overflow-y-auto">
                  {mappableEvents.map((event) => (
                    <li key={String(event.id)}>
                      <button
                        type="button"
                        onClick={() => handleSelectEvent(event)}
                        className={`w-full rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                          String(event.id) === selectedId
                            ? 'border-accent bg-accent/10 text-slate-100'
                            : 'border-transparent text-slate-300 hover:bg-slate-800/50'
                        }`}
                      >
                        <span className="block truncate font-medium">
                          {event.title ?? `Kejadian ${event.id}`}
                        </span>
                        <span className="block text-slate-500">
                          {formatDateTime(event.occurredAt)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </div>
      )}
    </Page>
  )
}
