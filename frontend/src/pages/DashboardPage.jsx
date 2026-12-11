/**
 * Dashboard — dibangun penuh pada Tahap 2.
 * Saat ini hanya kerangka halaman dengan status integrasi backend yang jujur.
 */
import Page from '../components/layout/Page.jsx'
import { Card, CardHeader } from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import { isBackendConfigured } from '../services/apiClient.js'

export default function DashboardPage() {
  return (
    <Page
      title="Dashboard"
      subtitle="Ringkasan kejadian geologi dari MAGMA Indonesia"
    >
      <div className="grid gap-4">
        <Card>
          <CardHeader
            title="Status Integrasi Frontend"
            description="Tahap 1 — fondasi selesai; dashboard data aktif pada Tahap 2."
            actions={
              <Badge tone={isBackendConfigured() ? 'success' : 'warning'}>
                {isBackendConfigured()
                  ? 'Backend terkonfigurasi'
                  : 'Backend belum dikonfigurasi'}
              </Badge>
            }
          />
          <ul className="list-inside list-disc space-y-1 text-xs text-slate-400">
            <li>Kerangka layout, navigasi, dan design system aktif.</li>
            <li>
              Ringkasan kejadian dan info terbaru akan mengambil data dari
              endpoint backend (Orang 1) pada Tahap 2.
            </li>
            <li>
              Preview peta 3D menggunakan slot integrasi modul CesiumJS
              (Orang 2) dan belum menampilkan peta sungguhan.
            </li>
          </ul>
        </Card>
      </div>
    </Page>
  )
}
