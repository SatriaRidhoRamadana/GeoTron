/**
 * State data daftar kejadian untuk seluruh aplikasi.
 * queryKey ['events', filters] membuat dashboard dan halaman daftar
 * berbagi cache React Query; filter server-side cukup mengisi filters.
 */
import { useQuery } from '@tanstack/react-query'
import {
  fetchEvents,
  toNormalizedEvents,
  sortEventsByNewest,
  extractEventMeta,
} from '../services/events.js'

export default function useEvents(filters = {}) {
  const query = useQuery({
    queryKey: ['events', filters],
    queryFn: ({ signal }) => fetchEvents(filters, { signal }),
  })

  return {
    ...query,
    events: query.data ? sortEventsByNewest(toNormalizedEvents(query.data)) : [],
    // meta backend: {source, fetched_at, cache, upstream_pages, has_more}
    meta: query.data ? extractEventMeta(query.data) : null,
  }
}
