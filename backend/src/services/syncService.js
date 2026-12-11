import { settings } from '../config/settings.js'
import { fetchMagma } from './magmaService.js'
import { getCache, putCache } from '../models/cacheStore.js'
import { AppError } from '../utils/errors.js'

const listEndpoints = [
  ['/api/v2/volcano/ven', { page: 1 }],
  ['/api/v2/ground-movement', { page: 1 }],
  ['/api/v2/earthquake-tsunami', { page: 1 }],
]

export async function refreshEventLists() {
  if (settings.magmaMode === 'mock') {
    return { mode: 'mock', refreshed_at: new Date().toISOString(), refreshed: 0 }
  }
  const refreshed = []
  for (const [path, query] of listEndpoints) {
    const key = `${settings.magmaBaseUrl}${path}?${new URLSearchParams(query)}`
    const previous = getCache(key)
    try {
      const payload = await fetchMagma(path, query)
      if (!Array.isArray(payload?.data)) throw new AppError(502, 'MAGMA_INVALID_RESPONSE', `${path} returned an unexpected list response.`)
      putCache(key, payload)
      refreshed.push({ path, status: 'updated' })
    } catch (error) {
      refreshed.push({ path, status: previous ? 'stale' : 'failed', error: error.code ?? 'UPSTREAM_ERROR' })
    }
  }
  const failed = refreshed.some((entry) => entry.status === 'failed')
  return { source: 'MAGMA', refreshed_at: new Date().toISOString(), refreshed, ...(failed ? { warning: 'Some datasets could not be refreshed; cached values, if any, were retained.' } : {}) }
}