import Page from '../components/layout/Page.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Button from '../components/ui/Button.jsx'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <Page title="Halaman tidak ditemukan" subtitle="GeoTron">
      <EmptyState
        title="Rute tidak dikenal"
        description="Periksa kembali tautan, atau kembali ke dashboard."
        action={
          <Link to="/">
            <Button size="sm" variant="secondary">Kembali ke Dashboard</Button>
          </Link>
        }
      />
    </Page>
  )
}
