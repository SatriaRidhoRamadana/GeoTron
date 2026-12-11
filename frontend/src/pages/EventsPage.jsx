/**
 * Event Explorer — dibangun penuh pada Tahap 3.
 */
import Page from '../components/layout/Page.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function EventsPage() {
  return (
    <Page
      title="Daftar Kejadian"
      subtitle="Telusuri kejadian geologi dari MAGMA Indonesia"
    >
      <EmptyState
        title="Event Explorer dibangun pada Tahap 3"
        description="Setelah kontrak endpoint backend final, halaman ini akan menampilkan daftar kejadian beserta pencarian dan filter."
      />
    </Page>
  )
}
