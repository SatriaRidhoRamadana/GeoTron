/**
 * Event Explorer (Tahap 3).
 *
 * Data: cache React Query ['events'] yang sama dengan dashboard.
 * Pencarian, filter kategori, dan sorting berjalan di sisi klien atas
 * data yang sudah termuat. Ketika backend (Orang 1) mendukung parameter
 * query, filter cukup dipindah ke argumen useEvents(filters) — struktur
 * UI tidak berubah.
 *
 * Kategori filter diturunkan dari nilai yang benar-benar muncul di
 * data respons, bukan daftar kategori buatan frontend.
 */
import { useMemo, useState } from 'react'
import Page from '../components/layout/Page.jsx'
import { Card, CardHeader } from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import Input from '../components/ui/Input.jsx'
import Spinner from '../components/ui/Spinner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import EventListItem from '../components/events/EventListItem.jsx'
import useEvents from '../hooks/useEvents.js'

const SORT_OPTIONS = [
  { value: 'newest', label: 'Terbaru dulu' },
  { value: 'oldest', label: 'Terlama dulu' },
  { value: 'default', label: 'Urutan respons' },
]

function matchesTerm(event, term) {
  if (!term) return true
  const haystack = [event.title, event.category, String(event.id)]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  return haystack.includes(term.toLowerCase())
}

function sortList(list, mode) {
  const timeOf = (event) =>
    event.occurredAt ? new Date(event.occurredAt).getTime() : null
  const anyTime = list.some((event) => timeOf(event) !== null)
  if (!anyTime || mode === 'default') return list

  const missing = Number.NEGATIVE_INFINITY
  return [...list].sort((a, b) => {
    const ta = timeOf(a) ?? missing
    const tb = timeOf(b) ?? missing
    return mode === 'oldest' ? ta - tb : tb - ta
  })
}

export default function EventsPage() {
  const { events, isLoading, isError, error, refetch, dataUpdatedAt } =
    useEvents()

  const [term, setTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [sortMode, setSortMode] = useState('newest')

  // Kategori hanya dari data nyata yang termuat.
  const categories = useMemo(() => {
    const unique = new Set(
      events.map((event) => event.category).filter((value) => value != null),
    )
    return [...unique].sort((a, b) => String(a).localeCompare(String(b)))
  }, [events])

  const filtered = useMemo(() => {
    const result = events.filter(
      (event) =>
        matchesTerm(event, term) &&
        (category === 'all' || String(event.category) === category),
    )
    return sortList(result, sortMode)
  }, [events, term, category, sortMode])

  const resetFilters = () => {
    setTerm('')
    setCategory('all')
    setSortMode('newest')
  }

  const hasActiveFilter =
    term !== '' || category !== 'all' || sortMode !== 'newest'

  return (
    <Page
      title="Daftar Kejadian"
      subtitle="Telusuri kejadian geologi dari MAGMA Indonesia"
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
          title="Daftar kejadian belum tersedia"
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
          description="Backend merespons tanpa isi. Daftar akan terisi otomatis saat backend (Orang 1) mulai mengirim data MAGMA."
        />
      ) : (
        <Card>
          <CardHeader
            title="Event Explorer"
            description={`${filtered.length} dari ${events.length} kejadian ditampilkan.`}
          />

          {/* Pencarian, filter kategori, dan urutan */}
          <div className="mb-4 grid gap-3 md:grid-cols-3">
            <Input
              id="event-search"
              type="search"
              label="Cari kejadian"
              placeholder="Judul, kategori, atau id..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            <label className="block" htmlFor="event-category">
              <span className="mb-1 block text-xs font-medium text-slate-400">
                Filter kategori
              </span>
              <select
                id="event-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-md border border-slate-700 bg-surface px-3 py-2 text-sm text-slate-100 focus:border-accent focus:outline-none"
              >
                <option value="all">Semua kategori</option>
                {categories.map((value) => (
                  <option key={String(value)} value={String(value)}>
                    {String(value)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block" htmlFor="event-sort">
              <span className="mb-1 block text-xs font-medium text-slate-400">
                Urutan
              </span>
              <select
                id="event-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
                className="w-full rounded-md border border-slate-700 bg-surface px-3 py-2 text-sm text-slate-100 focus:border-accent focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="Tidak ada kejadian yang cocok"
              description="Coba ubah kata pencarian atau filter kategori."
              action={
                hasActiveFilter ? (
                  <Button size="sm" variant="secondary" onClick={resetFilters}>
                    Reset pencarian & filter
                  </Button>
                ) : null
              }
            />
          ) : (
            <ul>
              {filtered.map((event) => (
                <EventListItem key={String(event.id)} event={event} />
              ))}
            </ul>
          )}
        </Card>
      )}
    </Page>
  )
}
