/**
 * Navigasi utama GeoTron.
 * Di desktop tampil tetap di kiri; di layar kecil menjadi drawer yang
 * dikendalikan AppShell (onClose dipanggil setelah memilih rute).
 */
import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Dashboard',
    hint: 'Ringkasan kejadian',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
      />
    ),
  },
  {
    to: '/events',
    label: 'Daftar Kejadian',
    hint: 'Event Explorer',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm0 5.25h.007v.008H3.75V12Zm0 5.25h.007v.008H3.75v-.008Z"
      />
    ),
  },
  {
    to: '/map',
    label: 'Peta 3D',
    hint: 'Map Explorer',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9 9 0 0 0 9-9c0-1.5-.5-2.5-1.5-3.5-1 1-2 1.5-3 1.5s-2-.5-3-1.5-2-1.5-3-1.5-2 .5-3 1.5c-1-1-1.5-2-1.5-3.5C1.5 8.5 3 21 12 21Zm0 0c0-4 1-7 3-9M6 6c2 0 4-1 6-3"
      />
    ),
  },
  {
    to: '/offline',
    label: 'Area Offline',
    hint: 'Offline Field Kit',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3.5 3.5 0 0 1 1.675 6.667A3.75 3.75 0 0 1 17.25 19.5H6.75Z"
      />
    ),
  },
  {
    to: '/spatial',
    label: 'Spatial Report',
    hint: 'Konteks lokasi',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 12h6l-6 3 3 3-3 3M8.25 3.75h-3a2.25 2.25 0 0 0-2.25 2.25v12a2.25 2.25 0 0 0 2.25 2.25h"
      />
    ),
  },
]

function NavIcon({ children }) {
  return (
    <svg
      className="h-5 w-5 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export default function Sidebar({ open, onClose }) {
  const linkClass = ({ isActive }) =>
    `flex items-start gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
      isActive
        ? 'bg-accent/10 text-accent'
        : 'text-slate-300 hover:bg-slate-800/70'
    }`

  const nav = (
    <nav className="flex flex-col gap-1" aria-label="Navigasi utama">
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass} onClick={onClose}>
          <NavIcon>{item.icon}</NavIcon>
          <span>
            <span className="block font-medium">{item.label}</span>
            <span className="block text-xs text-slate-500">{item.hint}</span>
          </span>
        </NavLink>
      ))}
    </nav>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-surface-raised/40 md:block">
        <div className="sticky top-0 flex h-screen flex-col p-4">
          <Brand />
          <div className="mt-6">{nav}</div>
          <SourceNote />
        </div>
      </aside>

      {/* Drawer mobile */}
      {open ? (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-slate-950/70"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 w-64 overflow-y-auto border-r border-slate-800 bg-surface-raised p-4">
            <Brand />
            <div className="mt-6">{nav}</div>
            <SourceNote />
          </div>
        </div>
      ) : null}
    </>
  )
}

function Brand() {
  return (
    <div className="flex items-center gap-2 px-1">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/15 text-accent" aria-hidden="true">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9c0-1.5-.5-2.5-1.5-3.5-1 1-2 1.5-3 1.5s-2-.5-3-1.5-2-1.5-3-1.5-2 .5-3 1.5c-1-1-1.5-2-1.5-3.5C1.5 8.5 3 21 12 21Z" />
        </svg>
      </span>
      <span>
        <span className="block text-sm font-semibold tracking-wide text-slate-100">GeoTron</span>
        <span className="block text-[10px] uppercase tracking-widest text-slate-500">Geohazard Explorer</span>
      </span>
    </div>
  )
}

function SourceNote() {
  return (
    <p className="mt-auto pt-8 text-[10px] leading-relaxed text-slate-500">
      Data kejadian bersumber dari MAGMA Indonesia melalui backend internal.
      GeoTron menampilkan informasi resmi tanpa menambah interpretasi baru.
    </p>
  )
}
