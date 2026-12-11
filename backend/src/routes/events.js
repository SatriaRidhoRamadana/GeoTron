import { Router } from 'express'
import { asyncHandler } from '../utils/errors.js'
import { getEvent, getSpatialReport, listEvents } from '../services/eventService.js'

export function createEventRouter() {
  const router = Router()

  router.get('/', asyncHandler(async (request, response) => {
    response.json(await listEvents(request.query))
  }))

  router.get('/locations', asyncHandler(async (request, response) => {
    const result = await listEvents({ ...request.query })
    response.json({ data: result.data.filter((event) => event.latitude !== null && event.longitude !== null).map(({ id, latitude, longitude, event_type, title, official_status, event_time, source_url }) => ({ id, latitude, longitude, event_type, title, official_status, event_time, source_url })), meta: { ...result.meta, returned: result.data.filter((event) => event.latitude !== null && event.longitude !== null).length } })
  }))

  router.get('/:id/spatial-report', asyncHandler(async (request, response) => {
    response.json(await getSpatialReport(request.params.id))
  }))

  router.get('/:id', asyncHandler(async (request, response) => {
    response.json(await getEvent(request.params.id))
  }))

  return router
}