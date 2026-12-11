import { tmpdir } from 'node:os'
import { join } from 'node:path'

process.env.DATABASE_PATH = join(tmpdir(), `geotron-test-${process.pid}.sqlite`)
process.env.TOKEN_PATH = join(tmpdir(), `geotron-token-test-${process.pid}.json`)