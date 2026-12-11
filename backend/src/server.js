import { createApp } from './app.js'
import { settings } from './config/settings.js'

const app = createApp()
const server = app.listen(settings.port, () => {
  console.log(`GeoTron backend listening on port ${settings.port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}