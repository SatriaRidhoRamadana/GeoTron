import { AppError } from '../utils/errors.js'

export { asyncHandler } from '../utils/errors.js'

export function errorHandler(error, _request, response, _next) {
  const status = error instanceof AppError ? error.status : 500
  const body = {
    error: {
      code: error instanceof AppError ? error.code : 'INTERNAL_ERROR',
      message: status === 500 ? 'An unexpected backend error occurred.' : error.message,
    },
  }

  if (error instanceof AppError && error.details) body.error.details = error.details
  if (status === 500) console.error('Unhandled request error:', error.message)
  response.status(status).json(body)
}