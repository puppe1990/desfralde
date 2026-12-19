import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

import { createSqliteClient } from './client'
import { createDesfraldeStore } from './desfralde-store'

describe('createSqliteClient', () => {
  const clients: Array<{ close: () => void }> = []
  const directories: Array<string> = []

  afterEach(() => {
    for (const client of clients) client.close()
    clients.length = 0
    for (const directory of directories) {
      rmSync(directory, { recursive: true, force: true })
    }
    directories.length = 0
  })

  it('creates the SQLite file at DATABASE_PATH and ensures the schema', async () => {
    const directory = mkdtempSync(join(tmpdir(), 'desfralde-'))
    directories.push(directory)
    const databasePath = join(directory, 'data', 'app.db')

    const client = createSqliteClient({
      NODE_ENV: 'production',
      DATABASE_PATH: databasePath,
    })
    clients.push(client)

    const children = await createDesfraldeStore(client).listChildren()

    expect(children).toEqual([])
    expect(existsSync(databasePath)).toBe(true)
  })
})
