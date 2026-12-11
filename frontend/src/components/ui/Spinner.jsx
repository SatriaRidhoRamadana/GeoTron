/** Indikator loading kecil (dipakai bersama teks oleh pemanggil). */
export default function Spinner({ className = '' }) {
  return (
    <span
      role="status"
      aria-label="Memuat"
      className={`inline-block h-4 w-4 animate-spin rounded-full border-2 border-slate-600 border-t-accent ${className}`}
    />
  )
}
