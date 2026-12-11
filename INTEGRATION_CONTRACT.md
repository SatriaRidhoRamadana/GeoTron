# GeoTron — Kontrak Integrasi Antar Modul

Dokumen ini menyatukan kontrak antar modul tim GeoTron berdasarkan koleksi
resmi **MAGMA - OPEN API v2 (Public).postman_collection.json** (root repo)
dan struktur frontend di folder `frontend/`. Setiap anggota cukup mengikuti
endpoint internal di bawah; detail field MAGMA mengacu pada koleksi tersebut.

## Prinsip

1. Frontend HANYA memanggil backend internal (`VITE_API_BASE_URL`), tidak
   pernah langsung ke MAGMA.
2. Kredensial MAGMA (`app_id`, `secret_key`, Bearer token) hanya hidup di
   backend. Alasan operasional dari koleksi: login sukses dibatasi 1x/jam
   per app_id, kegagalan login 10x/jam, rate limit `/api/v2` 60 permintaan/
   menit dan 5.000/hari per app_id. Frontend memegang kredensial akan
   membocorkan dan membakar kuota.
3. Endpoint upstream TANPA token yang boleh di-proxy murah oleh backend:
   - `GET /api/public/geohazard/my-location?lat&lng` (zona bahaya per titik)
   - `GET /api/public/geohazard/map-layer/*` (WMS GeoServer)
   - `GET /api/public/cap/*` (feed/peringatan XML)
   Endpoint `/api/v2/area/*` (wilayah administratif) memakai token.
4. GeoTron menampilkan informasi resmi apa adanya. Tidak ada prediksi,
   skor risiko, atau interpretasi baru buatan aplikasi.

## Endpoint internal frontend <- backend (Orang 1)

Semua respons JSON. Daftar memakai pembungkus ala MAGMA `{data, links, meta}`
atau array polos; frontend menoleransi keduanya.

| Endpoint internal | Sumber MAGMA upstream | Isi |
| --- | --- | --- |
| `GET /events` | `/api/v2/volcano/ven` + `/api/v2/earthquake-tsunami` + `/api/v2/ground-movement` (masing-masing halaman pertama, lalu di-gabung) | Daftar kejadian lintas domain, terbaru dulu. Field per item boleh field MAGMA asli; frontend membaca field di tabel pemetaan bawah. |
| `GET /events/{id}` | detail VEN (`/volcano/ven/{id}`), gempa (`/earthquake-tsunami/{id}`), atau gerakan tanah (`/ground-movement/{id}`) | Detail satu kejadian. Bungkus `{data: item}` atau `{data: {laporan: item}}` didukung. Sertakan field mentah `deskripsi`/`rekomendasi` (HTML) — frontend merendernya sebagai teks polos. |

Filter yang diharapkan frontend (opsional, AND): `domain` (`ven|gempa|gerakan_tanah`),
`code`/volcano, `search`, `start_date`, `end_date`, `page`. Frontend saat ini
menfilter di sisi klien; begitu backend mendukung parameter ini, pemanggilan
`useEvents(filters)` tinggal diisi tanpa perubahan UI.

## Pemetaan field yang dibaca frontend (bentuk MAGMA asli)

| Kebutuhan UI | Field VEN | Field gempa | Field gerakan tanah |
| --- | --- | --- | --- |
| id | `id` | `id` | `id` (list) / `laporan.id` (detail) |
| judul | — (frontend memakai `nama_gunung_api`) | `judul` | `judul` (list) / `laporan.judul` |
| kategori/domain | `code_ga`,`nama_gunung_api` | `magnitude` | `kerentanan`/`provinsi` |
| waktu kejadian | `iso_datetime` | `iso_datetime` | `iso_datetime` |
| pembaruan | — | — | `updated_at` |
| koordinat | `latitude`,`longitude` | `latitude`,`longitude` | `latitude`,`longitude` (bisa null) |
| konteks khusus | `tingkat_aktivitas`, `foto` | `magnitude`, `kedalaman`, `lokasi`, `kota_terdekat`, `thumbnail` | `provinsi`…`kelurahan`, `thumbnail`, `foto_kejadian` |
| teks laporan | `deskripsi.visual`, `rekomendasi` | `deskripsi`, `rekomendasi` | `laporan.deskripsi`, `rekomendasi[]` |
| tautan sumber | `share.url` | `url`/`share.url` | `url`/`share.url` |

Kode pemetaan persisnya: `frontend/src/services/events.js`.

## Endpoint spatial (Orang 1/Orang 5)

| Endpoint internal | Sumber upstream | Isi |
| --- | --- | --- |
| `GET /spatial/my-location?lat&lng` | `/api/public/geohazard/my-location` | Provinsi, kab/kota, zona KRB, gerakan tanah, gempa, tsunami pada satu titik. |
| `GET /spatial/provinces` | `/api/v2/area/provinces` | Daftar provinsi. |
| `GET /spatial/provinces/{provinceId}/cities` | `/api/v2/area/provinces/{id}/cities` | Kab/kota. |
| `GET /spatial/cities/{cityId}/districts` | `/api/v2/area/cities/{id}/districts` | Kecamatan. |
| `GET /events/{id}/spatial-report` | agregasi Orang 5 | Ringkasan konteks lokasi kejadian (deskriptif, tanpa analisis baru). |

Kode jembatan: `frontend/src/services/spatial.js`.

## Kontrak komponen peta 3D (Orang 2)

Komponen frontend: `frontend/src/components/map/MapPanel.jsx`. Orang 2 cukup
mengganti isi render slot dengan instance CesiumJS dan menghubungkan props:

- `events[]` — marker kejadian `{id, latitude, longitude, title, ...}` (hanya yang berkoordinat).
- `selectedEventId` — marker yang sedang dipilih (disorot).
- `onSelectEvent(event)` — dipanggil ketika marker dipilih dari peta.
- `focusEvent` — event yang kameranya harus dituju (flyTo); null-kan setelah selesai.
- `height` — tinggi panel.

Sinkronisasi UI <> peta sudah berjalan lewat query param `/map?event={id}`,
jadi pilihan kejadian bisa dibagikan lewat URL dan tombol detail langsung
menyorot marker yang sama.

## Kontrak modul offline (Orang 4)

Modul mengekspos objek global `window.geotronOffline`:

- `listSavedAreas()` -> array area tersimpan.
- `downloadArea({label, south, north, west, east})` -> mulai unduh area.
- `removeSavedArea(areaId)` -> hapus area.
- `getLastSyncTime()` -> waktu sinkronisasi terakhir.
- `getDownloadProgress()` (opsional) -> `{percent|message}` progres aktif.

Bentuk item area yang dibaca UI (defensif): `id|areaId|uuid`,
`label|name|title`, `downloadedAt|savedAt|created_at`, `sizeBytes|size`,
bbox `south/north/west/east` (atau `minLat/maxLat/minLon/maxLon`).
Kode jembatan: `frontend/src/services/offline.js`; halaman `/offline` sudah
memanggil semua fungsi tersebut dan mengaktifkan dirinya begitu modul ada.

## Ringkasan agregat untuk dashboard (opsional, Orang 1)

Sumber upstream siap pakai yang cocok untuk kartu ringkasan dashboard:
`/api/v2/geohazard-dashboard/statistics?period=N` (jumlah VAR/VEN/VONA
N hari terakhir), `/api/v2/geohazard-dashboard/gunung-api` (jumlah gunung api
per level aktivitas), dan `/api/v2/home/esdm` (highlight lintas domain).
Bila backend menyediakan proxy-nya (mis. `GET /dashboard/summary`),
frontend cukup menambahkan satu hook+kartu tanpa mengubah yang lain.

## Update: kontrak `/events` TERKONFIRMASI (backend Orang 1 aktif)

Bagian "Endpoint internal frontend <- backend" di atas untuk `/events`
kini terkonfirmasi sebagai berikut (sumber: backend berjalan di
`http://localhost:8080/api`):

- `GET /events` mendukung parameter opsional `event_type`
  (`eruption|ground_movement|earthquake`), `search`, `code`, `start_date`,
  `end_date`, `province_id`, `city_id`, `page`. Frontend hanya mengirim
  parameter yang benar-benar dipakai.
- Respons: `{ data: [...], meta: { source, fetched_at, cache: hit|miss|stale,
  upstream_pages, has_more } }`.
- Item memakai field backend: `id` (namespaced, mis. `eruption:<source-id>`),
  `title`, `event_type`, `latitude`, `longitude`, `official_status` (bisa
  null — frontend tidak membuat status sendiri), `description`, `location`,
  `event_time`, `source`, `source_url`, `source_updated_at`, `fetched_at`,
  dan `source_data` (payload MAGMA asli).
- `meta.fetched_at` dipakai frontend sebagai waktu pengambilan data
  (label 'Diambil'), dan `cache === 'stale'` ditampilkan eksplisit sebagai
  data cache lama — bukan real-time.
- Detail kejadian memakai id namespaced: `GET /events/{id}` dengan
  `id` seperti `eruption:<source-id>` (dienkripsi URL oleh frontend).

Pemetaan frontend aktual: `frontend/src/services/events.js`.
