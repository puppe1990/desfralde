import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

import { createClient } from '@libsql/client'
import type { Client } from '@libsql/client'

import { createDesfraldeStore } from './desfralde-store'
import { resolveDatabaseUrl } from '../lib/database-url'

export function createSqliteClient(
  env: NodeJS.ProcessEnv = process.env,
): Client {
  const url = resolveDatabaseUrl({
    nodeEnv: env.NODE_ENV,
    databasePath: env.DATABASE_PATH,
    databaseUrl: env.DATABASE_URL,
  })
  mkdirSync(dirname(url.slice('file:'.length)), { recursive: true })
  const client = createClient({ url })
  void client.execute('PRAGMA journal_mode = WAL').catch(() => {})
  void client.execute('PRAGMA busy_timeout = 5000').catch(() => {})
  return client
}

let store: ReturnType<typeof createDesfraldeStore> | undefined

export function getDesfraldeStore() {
  if (!store) {
    store = createDesfraldeStore(createSqliteClient())
  }
  return store
}
