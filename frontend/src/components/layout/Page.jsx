/**
 * Bingkai standar satu halaman: Header (dengan akses drawer mobile)
 * diikuti area konten dengan padding konsisten.
 */
import { useOutletContext } from 'react-router-dom'
import Header from './Header.jsx'

export default function Page({
  title,
  subtitle,
  lastUpdated,
  lastUpdatedLabel,
  children,
}) {
  const { openSidebar } = useOutletContext() ?? {}

  return (
    <>
      <Header
        title={title}
        subtitle={subtitle}
        lastUpdated={lastUpdated}
        lastUpdatedLabel={lastUpdatedLabel}
        onOpenSidebar={openSidebar}
      />
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </>
  )
}
