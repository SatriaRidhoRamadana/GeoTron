/**
 * Badge/status kecil.
 *
 * Props:
 * - tone: 'neutral' | 'info' | 'success' | 'warning' | 'danger'
 * - children: isi badge (teks status).
 *
 * Catatan integrasi: warna badge status kejadian harus mengikuti
 * kategori/status yang benar-benar dikirim backend (Orang 1).
 * Jangan menciptakan level bahaya baru dari sisi frontend.
 */

const TONES = {
  neutral: 'bg-slate-800 text-slate-300 border-slate-700',
  info: 'bg-sky-950 text-sky-300 border-sky-800',
  success: 'bg-emerald-950 text-emerald-300 border-emerald-800',
  warning: 'bg-amber-950 text-amber-300 border-amber-800',
  danger: 'bg-rose-950 text-rose-300 border-rose-800',
}

export default function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
