import { useEffect, useState } from 'react'

/**
 * Status koneksi browser (navigator.onLine + event online/offline).
 *
 * Catatan: ini hanya status koneksi perangkat. Status sinkronisasi data
 * offline (Orang 4) akan diintegrasikan lewat src/services/offline.js.
 */
export default function useOnlineStatus() {
  const [online, setOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  )

  useEffect(() => {
    const goOnline = () => setOnline(true)
    const goOffline = () => setOnline(false)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online', goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])

  return online
}
