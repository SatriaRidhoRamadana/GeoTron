/**
 * Jembatan UI ke modul Spatial Context Report (Orang 5).
 *
 * KONTRAK BELUM FINAL (menunggu Orang 5):
 * - GET {BASE}/events/{id}/spatial-report -> ringkasan konteks lokasi.
 *
 * Frontend hanya menampilkan hasil apa adanya; tidak melakukan
 * analisis atau interpretasi tambahan sendiri.
 */

import { getJson } from './apiClient.js'

export function fetchSpatialReport(eventId, { signal } = {}) {
  return getJson(`/events/${encodeURIComponent(eventId)}/spatial-report`, {
    signal,
  })
}
