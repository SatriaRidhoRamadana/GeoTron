import assert from 'node:assert/strict'
import { test } from 'node:test'
import { eventInternals } from '../src/services/eventService.js'

test('normalizes eruption records without changing the official activity label', () => {
  const normalized = eventInternals.normalizeEvent('eruption', {
    id: 'eruption-id',
    nama_gunung_api: 'Merapi',
    latitude: -7.5,
    longitude: 110.4,
    tingkat_aktivitas: 'Level III (Siaga)',
    iso_datetime: '2026-12-10T10:00:00+07:00',
    deskripsi: { visual: 'Kolom abu', instrumental: null },
  }, '2026-12-11T00:00:00.000Z')

  assert.equal(normalized.id, 'eruption:eruption-id')
  assert.equal(normalized.official_status, 'Level III (Siaga)')
  assert.equal(normalized.latitude, -7.5)
  assert.equal(normalized.description, 'Kolom abu')
  assert.equal(normalized.source, 'MAGMA')
})

test('rejects invalid coordinates for map locations without losing the source record', () => {
  const normalized = eventInternals.normalizeEvent('earthquake', {
    id: 'quake-id',
    latitude: 95,
    longitude: 110,
  }, '2026-12-11T00:00:00.000Z')

  assert.equal(normalized.latitude, null)
  assert.equal(normalized.longitude, null)
  assert.equal(normalized.source_data.id, 'quake-id')
})

test('does not coerce missing coordinate values to zero', () => {
  const normalized = eventInternals.normalizeEvent('ground_movement', {
    id: 'ground-id',
    latitude: null,
    longitude: null,
  }, '2026-12-11T00:00:00.000Z')

  assert.equal(normalized.latitude, null)
  assert.equal(normalized.longitude, null)
})