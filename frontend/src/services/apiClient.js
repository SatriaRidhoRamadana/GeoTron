/**
 * Klien HTTP tunggal untuk seluruh frontend GeoTron.
 *
 * Base URL diambil dari VITE_API_BASE_URL (file .env) dan menunjuk ke
 * backend internal buatan Orang 1, bukan langsung ke MAGMA API.
 *
 * Kontrak endpoint dengan Orang 1 belum final. Endpoint yang dipakai
 * ada di src/services/events.js dan src/services/spatial.js; ubah di
 * sana saja bila kontrak berubah.
 */

const RAW_BASE = import.meta.env.VITE_API_BASE_URL ?? ''
const BASE_URL = RAW_BASE.replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function buildUrl(path, params) {
  const url = `${BASE_URL}${path}`
  if (!params) return url
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value))
    }
  }
  const qs = search.toString()
  return qs ? `${url}?${qs}` : url
}

export function isBackendConfigured() {
  return BASE_URL.length > 0
}

export async function getJson(path, { params, signal } = {}) {
  if (!isBackendConfigured()) {
    throw new ApiError(
      'Backend belum dikonfigurasi. Isi VITE_API_BASE_URL pada file .env dengan alamat backend dari Orang 1.',
      0,
    )
  }

  let response
  try {
    response = await fetch(buildUrl(path, params), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new ApiError(
      `Tidak dapat menghubungi backend di ${BASE_URL}. Periksa apakah server backend sedang berjalan.`,
      0,
    )
  }

  if (!response.ok) {
    throw new ApiError(
      `Backend merespons ${response.status} ${response.statusText} untuk ${path}.`,
      response.status,
    )
  }

  try {
    return await response.json()
  } catch {
    throw new ApiError(`Respons dari ${path} bukan JSON yang valid.`, 0)
  }
}
