/**
 * Offline Area — dibangun pada Tahap 6 bersama modul Orang 4.
 * Semua tombol download/hapus akan aktif hanya setelah modul offline tersedia.
 */
import Page from '../components/layout/Page.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Badge from '../components/ui/Badge.jsx'
import { isOfflineModuleAvailable } from '../services/offline.js'

export default function OfflineAreaPage() {
  return (
    <Page
      title="Area Offline"
      subtitle="Unduh area tertentu untuk akses saat koneksi terbatas"
    >
      <EmptyState
        title="Modul offline belum terhubung"
        description="Daftar wilayah tersimpan, tombol Download Area, progres unduhan, dan waktu sinkronisasi akan aktif setelah modul offline-first (Orang 4) terintegrasi."
        action={
          <Badge tone={isOfflineModuleAvailable() ? 'success' : 'neutral'}>
            {isOfflineModuleAvailable()
              ? 'Modul offline terdeteksi'
              : 'Menunggu modul Orang 4'}
          </Badge>
        }
      />
    </Page>
  )
}
