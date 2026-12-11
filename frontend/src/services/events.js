/**
 * Akses data kejadian (event) MAGMA lewat backend internal.
 *
 * KONTRAK BELUM FINAL (menunggu Orang 1):
 * - GET {BASE}/events            -> daftar kejadian, filter opsional.
 * - GET {BASE}/events/{id}       -> detail satu kejadian.
 *
 * Filter di bawah hanya parameter kandidat; sesuaikan dengan skema
 * respons final backend. Jangan menambah makna/interpretasi baru di
 * sisi frontend atas data MAGMA.
 */

import { getJson } from './apiClient.js'

export function fetchEvents(filters = {}, { signal } = {}) {
  return getJson('/events', { params: filters, signal })
}

export function fetchEventDetail(eventId, { signal } = {}) {
  return getJson(`/events/${encodeURIComponent(eventId)}`, { signal })
}
