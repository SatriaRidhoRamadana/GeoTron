/**
 * Kerangka layout aplikasi: Sidebar + Header + konten halaman (Outlet).
 * Header menerima konfigurasi per halaman lewat route context sederhana:
 * setiap halaman merender Header sendiri agar judul/statusnya akurat.
 */
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Konteks agar halaman bisa membuka drawer di layar kecil. */}
        <Outlet context={{ openSidebar: () => setSidebarOpen(true) }} />
      </div>
    </div>
  )
}
