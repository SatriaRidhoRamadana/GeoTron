/**
 * Detail Kejadian — dibangun penuh pada Tahap 4.
 * Route: /events/:eventId (mendukung deep-link langsung dari peta/list).
 */
import { useParams } from 'react-router-dom'
import Page from '../components/layout/Page.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'

export default function EventDetailPage() {
  const { eventId } = useParams()

  return (
    <Page title="Detail Kejadian" subtitle="Informasi resmi dari sumbernya">
      <EmptyState
        title="Panel detail dibangun pada Tahap 4"
        description={
          eventId
            ? `Kejadian dengan id "${eventId}" akan menampilkan data resmi, lokasi, dan tautan ke peta 3D setelah integrasi backend selesai.`
            : 'ID kejadian tidak tersedia pada URL.'
        }
      />
    </Page>
  )
}
