/**
 * State data detail satu kejadian. Cache per event id sehingga navigasi
 * bolak-balik list <-> detail tidak memuat ulang.
 */
import { useQuery } from '@tanstack/react-query'
import {
  fetchEventDetail,
  normalizeEvent,
  unwrapDetail,
} from '../services/events.js'

export default function useEventDetail(eventId) {
  const query = useQuery({
    queryKey: ['event', eventId],
    enabled: Boolean(eventId),
    queryFn: ({ signal }) => fetchEventDetail(eventId, { signal }),
  })

  return {
    ...query,
    // Detail MAGMA membungkus payload di {data} atau {data:{laporan}}.
    event: query.data ? normalizeEvent(unwrapDetail(query.data)) : null,
  }
}
