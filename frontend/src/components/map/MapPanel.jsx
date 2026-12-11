/**
 * Wrapper peta 3D GeoTron — titik integrasi dengan modul CesiumJS (Orang 2).
 *
 * KONTRAK KOMPONEN (disepakati untuk Orang 2):
 * - events:            array kejadian {id, latitude, longitude, ...} untuk marker.
 * - selectedEventId:   id kejadian yang sedang dipilih; peta menyorot marker.
 * - onSelectEvent:     callback(event) ketika pengguna memilih marker di peta.
 * - focusEvent:         event yang kameranya harus dituju (flyTo). Setelah kamera
 *                       selesai, pemanggil mengganti nilai ini menjadi null.
 * - height:            tinggi panel, default tinggi layar konten.
 *
 * Selama modul Orang 2 belum tersedia, komponen ini merender placeholder
 * yang jujur (bukan peta palsu). Orang 2 cukup mengganti isi render dengan
 * instance CesiumJS dan menghubungkan props di atas.
 */

export default function MapPanel({
  events = [],
  selectedEventId = null,
  onSelectEvent,
  focusEvent = null,
  height = '60vh',
  className = '',
}) {
  return (
    <div
      className={`panel relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ height }}
      role="region"
      aria-label="Panel peta 3D"
    >
      <div className="max-w-sm p-6 text-center">
        <svg
          className="mx-auto h-10 w-10 text-slate-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9 9 0 0 0 9-9c0-1.5-.5-2.5-1.5-3.5-1 1-2 1.5-3 1.5s-2-.5-3-1.5-2-1.5-3-1.5-2 .5-3 1.5c-1-1-1.5-2-1.5-3.5C1.5 8.5 3 21 12 21Z"
          />
        </svg>
        <p className="mt-3 text-sm font-medium text-slate-200">
          Panel Peta 3D (CesiumJS)
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          Panel ini adalah slot integrasi modul peta 3D dari Orang 2. Peta akan
          tampil di sini setelah modul tersebut terhubung; saat ini belum ada
          data peta yang ditampilkan.
        </p>
        {events.length > 0 ? (
          <p className="mt-3 text-xs text-slate-500">
            {events.length} kejadian siap dikirim ke modul peta melalui props.
          </p>
        ) : null}
        {selectedEventId ? (
          <p className="mt-1 text-xs text-slate-500">
            Kejadian terpilih: {selectedEventId}
          </p>
        ) : null}
        {focusEvent ? (
          <p className="mt-1 text-xs text-slate-500">
            Permintaan arahkan kamera menunggu modul peta aktif.
          </p>
        ) : null}
        {onSelectEvent ? (
          <p className="mt-1 text-xs text-slate-500">
            Callback pemilihan marker aktif dan akan diteruskan ke modul peta.
          </p>
        ) : null}
      </div>
    </div>
  )
}
