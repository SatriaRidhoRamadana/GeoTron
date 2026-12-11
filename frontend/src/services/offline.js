/**
 * Jembatan UI ke modul offline-first (Orang 4).
 *
 * Orang 4 akan mengekspos API modul offline (Service Worker,
 * IndexedDB, download area, sinkronisasi). Sampai kontraknya final,
 * modul dianggap belum tersedia dan setiap fungsi di bawah melempar
 * OfflineModuleUnavailable sehingga UI dapat menampilkan status
 * 'modul belum terhubung' secara jujur, tanpa data palsu.
 */

export class OfflineModuleUnavailable extends Error {
  constructor() {
    super(
      'Modul offline (Orang 4) belum terhubung ke aplikasi. UI akan aktif penuh setelah modul tersebut tersedia.',
    )
    this.name = 'OfflineModuleUnavailable'
  }
}

export function isOfflineModuleAvailable() {
  // Kontrak kandidat: window.geotronOffline disediakan modul Orang 4.
  return typeof window !== 'undefined' && Boolean(window.geotronOffline)
}

export async function listSavedAreas() {
  if (!isOfflineModuleAvailable()) throw new OfflineModuleUnavailable()
  return window.geotronOffline.listSavedAreas()
}

export async function downloadArea(areaPayload) {
  if (!isOfflineModuleAvailable()) throw new OfflineModuleUnavailable()
  return window.geotronOffline.downloadArea(areaPayload)
}

export async function removeSavedArea(areaId) {
  if (!isOfflineModuleAvailable()) throw new OfflineModuleUnavailable()
  return window.geotronOffline.removeSavedArea(areaId)
}

export async function getLastSyncTime() {
  if (!isOfflineModuleAvailable()) throw new OfflineModuleUnavailable()
  return window.geotronOffline.getLastSyncTime()
}
