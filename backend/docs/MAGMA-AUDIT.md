# MAGMA OPEN API V2 Collection Audit

## Source and limitations

Audited locally from `MAGMA - OPEN API v2 (Public).postman_collection.json` in the workspace. The original collection was not modified. It contains 44 requests across Authentication, Geohazard API, Geospatial API and Common Alerting Protocol (CAP).

The collection-level auth is Bearer `{{token}}`. Hazard-domain `/api/v2/**` requests inherit it. Login uses `app_id` and `secret_key` query parameters. The Geospatial API and CAP requests explicitly set `noauth`. There are no custom request headers in the requests. Login has no populated request body; the saved login example's original request shows an empty form-data body. Other request bodies are absent/empty. The collection has one empty variable entry and no configured values for `{{url}}`, `{{app-id}}`, `{{app-secret}}`, or `{{token}}`; these must not be copied from an environment or guessed. Response examples show the API host `https://vsi.esdm.go.id/data`, used as the backend's configurable default base URL.

Every request has at least one saved response except WMS Layer. A saved response is a Postman example, not evidence that a request was executed now. The public Workspaces & Layers request was independently tested during this audit and returned HTTP 200 with `success: true`, two workspaces and an empty `layers` array. The private routes were not live-tested because the collection has no credential values. The saved examples contain dates from 2026 and are not treated as current state.

## Endpoint inventory

`Auth` values: `Bearer (inherited)` means the collection-level `{{token}}`; `None` means explicit no-auth; `Login` means credential parameters are required to obtain that bearer token. No endpoint in this table defines a custom HTTP header.

| Collection folder / request | MAGMA method and path | Parameters / variables | Auth | Saved response | GeoTron use |
| --- | --- | --- | --- | --- | --- |
| Authentication / Login | `POST /api/login/stakeholder` | Query: `app_id`, `secret_key` | Login | 200, 401, 429 | Backend token acquisition; login limit is 1 success/app ID/hour. |
| Status dan Informasi / Daftar Laporan Khusus | `GET /api/v2/press-release` | `search`, `page`, `limit`, `volcode`, `start_date`, `end_date` | Bearer | 200 | Optional official report listing. |
| Status dan Informasi / Detail Laporan Khusus | `GET /api/v2/press-release/:route` | Path: `route` | Bearer | 200 | Official report detail; increments view count. |
| Status dan Informasi / Daftar Gunung Api Aktif | `GET /api/v2/volcano/list` | None | Bearer | 200 | Volcano reference records and marker coordinates. |
| Status dan Informasi / Tingkat Aktivitas Gunung Api | `GET /api/v2/volcano/list/status` | None | Bearer | 200 | Official counts and names by activity level. |
| Status dan Informasi / Tingkat Aktivitas Gunung Api dan Tanggal Berlaku | `GET /api/v2/volcano/list/status-date` | None | Bearer | 200 | Official activity-level dates. |
| Status dan Informasi / Highlights | `GET /api/v2/home/esdm` | None | Bearer | 200 | Latest cross-domain summary. |
| Gunung Api / VAR / Daftar Laporan | `GET /api/v2/volcano/var` | None | Bearer | 200 | Latest periodic report per volcano. |
| Gunung Api / VAR / Laporan Aktivitas per Gunung Api | `GET /api/v2/volcano/var/:code` | Path: `code`; query: `page` | Bearer | 200 | Volcano report history. |
| Gunung Api / VAR / Laporan Aktivitas by Code dan Noticenumber | `GET /api/v2/volcano/var/:code/:noticenumber` | Path: `code`, `noticenumber` | Bearer | 200 | Single activity report. |
| Gunung Api / VAR / Cari Laporan | `GET /api/v2/volcano/var/filter` | `code` required; `start_date`, `end_date`, `page` optional | Bearer | 200 | Filtered activity report history. |
| Gunung Api / VEN / Daftar Kejadian Letusan | `GET /api/v2/volcano/ven` | Query: `page` | Bearer | 200 | Eruption event list, coordinates, time and official activity label. |
| Gunung Api / VEN / Data per Kejadian Letusan | `GET /api/v2/volcano/ven/:id` | Path: `id` (UUID) | Bearer | 200 | Eruption detail. |
| Gunung Api / VEN / Kejadian Letusan Terkini | `GET /api/v2/volcano/ven/latest` | None | Bearer | 200 | Latest eruption across volcanoes. |
| Gunung Api / VEN / Cari Kejadian Letusan | `GET /api/v2/volcano/ven/filter` | `code` required; `start_date`, `end_date`, `page` optional | Bearer | 200 | Filtered eruption events. |
| Gunung Api / VONA / Daftar VONA | `GET /api/v2/volcano/vona` | Query: `page` | Bearer | 200 | Aviation notices; volcano information has coordinates. |
| Gunung Api / VONA / VONA by ID | `GET /api/v2/volcano/vona/:uuid` | Path: `uuid` | Bearer | 200 | Single aviation notice. |
| Gunung Api / VONA / VONA Terkini | `GET /api/v2/volcano/vona/latest` | None | Bearer | 200 | Latest aviation notice. |
| Gunung Api / VONA / Cari VONA | `GET /api/v2/volcano/vona/filter` | `code` required; `start_date`, `end_date`, `page` optional | Bearer | 200 | Filtered aviation notices. |
| Gunung Api / Visual / Visual Monitoring | `GET /api/v2/volcano/visual` | `volcano_code`, `page` (starts at 0), `size`, `search` | Bearer | 200 | CCTV/IRCAM/Thermal image metadata; live image URLs. |
| Gunung Api / Visual / Visual by ID | `GET /api/v2/volcano/visual/:id/detail` | Path: natural key `id` | Bearer | 200 | Single camera record. |
| Gunung Api / Seismik / Helicorder | `GET /api/v2/volcano/helicorder` | `volcano_code`, `page` (starts at 0), `size`, `search` | Bearer | 200 | Seismometer inventory and preview metadata. |
| Gunung Api / Seismik / Render | `GET /api/v2/volcano/helicorder/:scnl/detail` | Path: `scnl` | Bearer | 200 | Full-size helicorder image metadata. |
| Gerakan Tanah / Daftar Tanggapan Gerakan Tanah | `GET /api/v2/ground-movement` | Query: `page` | Bearer | 200 | Ground-movement records and coordinates. |
| Gerakan Tanah / Gerakan Tanah by ID | `GET /api/v2/ground-movement/:id` | Path: UUID `id` | Bearer | 200 | Full report detail; increments view count. |
| Gerakan Tanah / Tanggapan Kejadian Terkini | `GET /api/v2/ground-movement/latest` | None | Bearer | 200 | Latest ground-movement report. |
| Gerakan Tanah / Cari Tanggapan Kejadian | `GET /api/v2/ground-movement/filter` | `start_date`, `end_date`, `search`, `province_id`, `city_id`, `page` | Bearer | 200 | Filtered ground-movement records. |
| Gempa Bumi / Daftar Kajian Gempa Bumi | `GET /api/v2/earthquake-tsunami` | Query: `page` | Bearer | 200 | Published earthquake studies with epicenter coordinates. |
| Gempa Bumi / Gempa by ID | `GET /api/v2/earthquake-tsunami/:id` | Path: UUID `id` | Bearer | 200 | Single earthquake study. |
| Gempa Bumi / Kejadian Gempa Bumi Terkini | `GET /api/v2/earthquake-tsunami/latest` | None | Bearer | 200 | Latest earthquake study. |
| Gempa Bumi / Cari Kejadian Gempa Bumi | `GET /api/v2/earthquake-tsunami/filter` | `start_date`, `end_date`, `search`, `page` | Bearer | 200 | Filtered earthquake studies. |
| Geohazard Dashboard / Tingkat Aktivitas Gunung Api | `GET /api/v2/geohazard-dashboard/gunung-api` | None | Bearer | 200 | Dashboard activity-level summary. |
| Geohazard Dashboard / Rekomendasi Teknis | `GET /api/v2/geohazard-dashboard/rektek` | None | Bearer | 200 | Latest official recommendations across domains. |
| Geohazard Dashboard / Statistics | `GET /api/v2/geohazard-dashboard/statistics` | Query: `period` (default 1, minimum 1) | Bearer | 200 | Counts of VAR, VEN and VONA reports. |
| Wilayah Administratif / Daftar Provinsi | `GET /api/v2/area/provinces` | None | Bearer | 200 | Administrative filter values. |
| Wilayah Administratif / Daftar Kabupaten dan Kota | `GET /api/v2/area/provinces/:province_id/cities` | Path: `province_id` | Bearer | 200 | Administrative filter values. |
| Wilayah Administratif / Daftar Kecamatan | `GET /api/v2/area/cities/:city_id/districts` | Path: `city_id` | Bearer | 200 | Administrative filter values. |
| Geospatial API / Geohazard Location Awareness | `GET /api/public/geohazard/my-location` | `lat` required (-11.5..6.5), `lng` required (94.5..141.5) | None | 200 | Point-in-polygon context at a supplied point; response preserved as official source output. |
| Geospatial API / WMS Layer | `GET /api/public/geohazard/map-layer/wms` | WMS passthrough params: `service`, `request`, `layers`, `styles`, `format`, `transparent`, `version`, `tiled`, `width`, `height`, `srs`, `bbox`; request-dependent extras | None | None | Optional Cesium imagery layer; raw image response. Must use WMS 1.1.1, tiled and grid-aligned bbox. |
| Geospatial API / Workspaces & Layers | `GET /api/public/geohazard/map-layer/layers` | None | None | 200 | Lists allowed workspaces; public `layers` is documented as empty. |
| CAP / VONA by Notice Number | `GET /api/public/cap/vona/:noticeNumber` | Path: `noticeNumber` | None | 200 XML | CAP XML export; not the internal JSON event contract. |
| CAP / VONA by Volcano | `GET /api/public/cap/vona/latest/:smithsonianId` | Path: Smithsonian `smithsonianId` | None | 200 XML | Latest CAP VONA for one volcano. |
| CAP / VEN by UUID | `GET /api/public/cap/ven/:uuid` | Path: `uuid` | None | 200 XML | CAP XML export for one eruption. |
| CAP / Feed | `GET /api/public/cap/feed` | None | None | 200 Atom XML | Public Atom feed of latest VONA/VEN IDs and summaries. |

## Verified saved response structures

These are field names and types described by the collection, cross-checked against saved examples where a JSON example body exists. Fields below are not a claim that the saved values remain current.

| MAGMA record | Saved response shape / fields | GeoTron relevance |
| --- | --- | --- |
| Active volcano list | Plain array: `ga_code` string, `ga_nama_gapi` string, `ga_lat_gapi`/`ga_lon_gapi` number, `ga_status` integer, `since` object, plus region/elevation/VONA fields | Stable volcano marker/reference data. |
| VEN list/detail | List: `data[]`, `links`, `meta`; detail: `success`, `data`. Record has `id`, `code_ga`, `nama_gunung_api`, `latitude`, `longitude`, `local_datetime`, `iso_datetime`, `tingkat_aktivitas`, `deskripsi`, `rekomendasi`, `share` | Eruption event and marker. |
| Ground movement list | `data[]`, `links`, `meta`; record has `id`, `judul`, `local_datetime`, `iso_datetime`, `latitude`, `longitude`, administrative names, short text, `url`, `share` | Ground-movement event and marker. |
| Ground movement detail | `success`, `data`; `data.laporan` contains report fields and may not include coordinates; `data.rekomendasi`, `data.share` | Detail may require coordinates from corresponding list record. |
| Earthquake study list/detail | List: `data[]`, `links`, `meta`; detail: `success`, `data`. Record has `id`, `judul`, `latitude`, `longitude`, `magnitude`, `kedalaman`, `local_datetime`, `lokasi`, `berpotensi_tsunami`, `url`, `share` | Earthquake event and marker. |
| Point-in-polygon | `success`, `data`; data includes `provinsi`, `kab_kota` and nullable `volcano`, `volcano_advisory`, `ground_movement`, `earthquake`, `tsunami` | Location-context response; advisory is distinct from mapped KRB zone. |
| CAP | XML `alert` in CAP 1.2; feed is Atom XML | Preserve as XML if integrated; do not treat as JSON. |

Descriptions document fields for most endpoints; the saved responses are examples, not exhaustive schemas. WMS has no saved response and returns raw image bytes according to its description. A few saved examples are absent or truncated in the provided attachment view, but the local collection was parsed in full; integration should validate live shapes before adding new mappings.

## Backend mapping

| Internal GeoTron path | MAGMA source(s) | Notes |
| --- | --- | --- |
| `GET /api/health` | None | Internal process check only. |
| `GET /api/events` | `GET /api/v2/volcano/ven`, `GET /api/v2/ground-movement`, `GET /api/v2/earthquake-tsunami` and documented filter routes | Normalized common record with namespaced ID. Each source's pagination is retained separately; source payload stays in `source_data`. |
| `GET /api/events/:id` | Corresponding VEN, ground movement or earthquake detail route | Exact namespaced ID from the list is required; namespaces prevent cross-domain collisions. |
| `GET /api/events/locations` | Same three event lists | Returns only records with validated decimal-degree coordinates. |
| `GET /api/events/:id/spatial-report` | Public `GET /api/public/geohazard/my-location?lat=...&lng=...` | Requires event detail coordinates; 60-second cache. |
| `GET /api/meta` | Local SQLite cache metadata | Includes last fetch timestamps and stale errors, not a real-time claim. |
| `POST /api/admin/sync` | First page of the three event lists | Requires internal `ADMIN_TOKEN`; no credential is forwarded to frontend. |

## Constraints to keep

- Private API quota: 60 requests/minute and 5,000/day per credential; respect `Retry-After`, avoid login loops.
- Successful login limit: 1 per app ID per hour; reuse the persisted bearer token.
- A list page can have up to 15 records, except endpoints with their own documented paging options.
- Ground movement and earthquake APIs include published responses/studies, not necessarily every raw incident.
- Ground-movement detail and press-release detail calls increment view counts.
- VONA/VAR search requires volcano `code`; start/end dates follow each endpoint's documented constraints.
- Geospatial public lookup is limited to Indonesia coordinate range and 60 requests/second per caller IP.
- WMS layer names are institution-provided; the public layer-list example returns an empty `layers` list. A WMS `404` may be a bad layer or unaligned tile bbox.
- Geospatial advisories are not KRB levels. Preserve their official disclaimer and source wording.

## Not verified / needs confirmation

- PVMBG stakeholder credentials, subscription validity and actual private API responses were unavailable locally; no private live integration is claimed.
- Confirm whether the team has approval and credentials for private endpoints, plus which hazard domains should be synchronized for the hackathon.
- Confirm whether historical paging should be fully downloaded or remain on-demand; a full backfill can use significant quota.
- Full WMS layer names require the separate official channel; no usable layer list is exposed by the public endpoint.
- Confirm desired retention and refresh cadence for report text/images. Camera/helicorder assets have different cache semantics and are not part of event polling.