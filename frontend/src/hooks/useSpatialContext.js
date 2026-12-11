/**
 * State konteks lokasi spasial (proxy my-location MAGMA) dan laporan
 * spatial-report per kejadian (Orang 5). Query hanya aktif ketika argumen
 * valid, sehingga halaman bisa menampilkan status 'belum memilih titik'.
 */
import { useQuery } from '@tanstack/react-query'
import {
  fetchLocationContext,
  fetchSpatialReport,
  unwrapLocationContext,
} from '../services/spatial.js'

export default function useSpatialContext(latitude, longitude) {
  const enabled =
    Number.isFinite(latitude) && Number.isFinite(longitude)

  const query = useQuery({
    queryKey: ['spatial-context', latitude, longitude],
    enabled,
    queryFn: ({ signal }) => fetchLocationContext(latitude, longitude, { signal }),
  })

  return {
    ...query,
    context: query.data ? unwrapLocationContext(query.data) : null,
  }
}

export function useSpatialReport(eventId) {
  const query = useQuery({
    queryKey: ['spatial-report', eventId],
    enabled: Boolean(eventId),
    queryFn: ({ signal }) => fetchSpatialReport(eventId, { signal }),
  })

  return query
}
