/**
 * 3D Map Explorer — layout halaman peta.
 * Isi peta berasal dari modul CesiumJS (Orang 2) lewat MapPanel.
 */
import Page from '../components/layout/Page.jsx'
import MapPanel from '../components/map/MapPanel.jsx'
import { Card, CardHeader } from '../components/ui/Card.jsx'

export default function MapExplorerPage() {
  return (
    <Page
      title="Peta 3D"
      subtitle="Eksplorasi lokasi kejadian pada peta Indonesia"
    >
      <div className="flex flex-col gap-4">
        <MapPanel height="70vh" />
        <Card>
          <CardHeader
            title="Panel Pemilihan Kejadian"
            description="Terhubung ke data backend pada Tahap 5; pemilihan kejadian akan menyorot marker dan mengarahkan kamera."
          />
        </Card>
      </div>
    </Page>
  )
}
