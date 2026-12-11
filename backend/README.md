# GeoTron Backend

Internal REST API for the GeoTron frontend. MAGMA is the source of official geohazard records; this service validates coordinates and maps selected records to a small internal event contract while retaining each source object unchanged in `source_data`.

## Requirements

- Node.js 22.5 or newer (uses the built-in `node:sqlite` API).
- MAGMA stakeholder `app_id` and `secret_key`, or a previously issued bearer token. Public GeoSpatial lookup does not need credentials.

## Run locally

```powershell
cd backend
npm install
Copy-Item .env.example .env
# Set MAGMA_APP_ID and MAGMA_APP_SECRET in backend/.env, or set MAGMA_ACCESS_TOKEN.
npm run dev
```

The API listens on `http://localhost:8080/api`, matching `frontend/.env.example`. The backend can also run without MAGMA credentials: health and metadata stay available, while uncached private-data requests return `503 MAGMA_NOT_CONFIGURED`. It never substitutes saved Postman examples as live data.

MAGMA permits one successful login per app ID per hour. The issued token is persisted under `backend/data/magma-token.json` and reused across restarts; the file is git-ignored. Provide `MAGMA_ACCESS_TOKEN` to use an already issued token. A rejected/revoked token is not automatically re-requested, to avoid login-limit lockouts. Replace the token/configuration after checking the subscription with PVMBG.

`MAGMA_MODE=mock` is an explicit empty mock mode: it returns an empty event list and does not fabricate sample events. Switch back to `live` to access MAGMA. `POST /api/admin/sync` is disabled unless `ADMIN_TOKEN` is configured.

## Internal endpoints

All paths below are relative to `/api`.

| Method and path | Purpose |
| --- | --- |
| `GET /health` | Process health and server timestamp. Does not claim MAGMA is reachable. |
| `GET /meta` | Source, mode, configured-credential flag, cache TTL and cache fetch/error metadata. |
| `GET /events` | First-page event records from VEN, ground movement and earthquake studies. |
| `GET /events/:id` | Single source record; use the namespaced `id` returned by `/events` (for example `eruption:<MAGMA id>`). |
| `GET /events/locations` | Valid-coordinate event markers for CesiumJS, with latitude/longitude in decimal degrees. |
| `GET /events/:id/spatial-report` | MAGMA point-in-polygon lookup at the event coordinate. |
| `POST /admin/sync` | Force-refresh first page of supported event feeds; requires `Authorization: Bearer <ADMIN_TOKEN>`. |

`GET /events` query parameters: `event_type`, `search`, `code`, `start_date`, `end_date`, `province_id`, `city_id`, and `page`. Dates use `YYYY-MM-DD`; `page` starts at 1. MAGMA list feeds paginate independently at up to 15 items per page; the same page is requested from each selected source and `meta.upstream_pages` preserves each upstream pagination object. The merged response does not imply a globally complete dataset or shared cross-domain page ordering. Volcano date-range search requires a volcano `code` per MAGMA's contract.

Event IDs are namespaced (`eruption:<MAGMA id>`, `ground_movement:<MAGMA id>`, `earthquake:<MAGMA id>`) to avoid collisions between MAGMA domains. The `source_data` object retains the upstream record. `official_status` is populated only where the source provides it; no computed risk, forecast, or reinterpretation is added. Invalid/missing coordinates become `null` and are excluded from `/events/locations`.

Example:

```http
GET http://localhost:8080/api/events?event_type=earthquake&page=1
```

The list response is `{ "data": [...], "meta": { "source": "MAGMA", "fetched_at": "...", "cache": "hit|miss|stale", "upstream_pages": {}, "has_more": false } }`. `meta.cache=stale` explicitly means the upstream was unavailable and a previously fetched payload was served. `source_updated_at` is populated only from an upstream update timestamp when present; `fetched_at` is the backend's fetch timestamp.

Error responses use `{ "error": { "code": "...", "message": "..." } }`. Upstream credentials and bearer tokens are never returned by internal endpoints or logged. Configure `CORS_ORIGIN` as a comma-separated origin allowlist; default is permissive for local hackathon development.

## Data and cache

SQLite stores upstream JSON payloads keyed by verified endpoint and query, fetch timestamp and last upstream error. Cache TTL defaults to five minutes. Requests fall back to stale cached data on upstream errors and mark it as stale in metadata. The protected sync endpoint refreshes the first page of VEN, ground movement and earthquake lists. No SQL event-table schema or inferred values are imposed on the official source records.

The public MAGMA geospatial endpoint is cached for 60 seconds. Its returned hazard-zone classes and descriptions are passed through as source data; clients must preserve MAGMA's advisory disclaimer and must not relabel an advisory overlay as a KRB zone.

## Frontend integration

The existing client uses `VITE_API_BASE_URL=http://localhost:8080/api`, which matches this backend's defaults. `fetchEvents` and `fetchEventDetail` match the event routes. The spatial helper calls `/events/:id/spatial-report`. For Cesium, request `/events/locations`; coordinate order remains named latitude/longitude, not GeoJSON `[longitude, latitude]`.

## Test

```powershell
npm test
```

Tests cover health and normalization rules. An actual private MAGMA integration cannot be claimed until PVMBG credentials are configured and a live request succeeds.

## Audit

See [docs/MAGMA-AUDIT.md](docs/MAGMA-AUDIT.md) for the full Postman collection inventory, saved-response coverage, and internal mapping.