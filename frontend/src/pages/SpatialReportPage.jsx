/**
 * Spatial Context Report — dibangun pada Tahap 7 bersama Orang 5.
 */
import Page from '../components/layout/Page.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function SpatialReportPage() {
  return (
    <Page
      title="Spatial Report"
      subtitle="Ringkasan konteks geografis lokasi kejadian"
    >
      <EmptyState
        title="Laporan konteks spasial belum tersedia"
        description="Halaman ini akan menampilkan hasil Spatial Context Report dari modul Orang 5 apa adanya, tanpa analisis tambahan dari frontend."
      />
    </Page>
  )
}
