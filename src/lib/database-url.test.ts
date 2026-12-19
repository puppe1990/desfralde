import { describe, expect, it } from 'vitest'

import { resolveDatabaseUrl } from './database-url'

describe('resolveDatabaseUrl', () => {
  it('uses DATABASE_PATH as a SQLite file URL', () => {
    expect(
      resolveDatabaseUrl({
        nodeEnv: 'production',
        databasePath: '/opt/desfralde/data/app.db',
      }),
    ).toBe('file:/opt/desfralde/data/app.db')
  })

  it('normalizes a DATABASE_PATH that already has the file: prefix', () => {
    expect(
      resolveDatabaseUrl({
        nodeEnv: 'production',
        databasePath: 'file:/opt/desfralde/data/app.db',
      }),
    ).toBe('file:/opt/desfralde/data/app.db')
  })

  it('accepts a file: DATABASE_URL in production', () => {
    expect(
      resolveDatabaseUrl({
        nodeEnv: 'production',
        databaseUrl: 'file:/var/lib/desfralde.db',
      }),
    ).toBe('file:/var/lib/desfralde.db')
  })

  it('prefers DATABASE_PATH over DATABASE_URL', () => {
    expect(
      resolveDatabaseUrl({
        nodeEnv: 'production',
        databasePath: '/opt/desfralde/app.db',
        databaseUrl: 'libsql://desfralde.turso.io',
      }),
    ).toBe('file:/opt/desfralde/app.db')
  })

  it('falls back to a local SQLite file outside production', () => {
    expect(resolveDatabaseUrl({ nodeEnv: 'development' })).toBe('file:local.db')
  })

  it('rejects a remote DATABASE_URL', () => {
    expect(() =>
      resolveDatabaseUrl({
        nodeEnv: 'production',
        databaseUrl: 'libsql://desfralde.turso.io',
      }),
    ).toThrow('Recebido: libsql://desfralde.turso.io')
  })

  it('fails in production when neither path is configured', () => {
    expect(() => resolveDatabaseUrl({ nodeEnv: 'production' })).toThrow(
      'DATABASE_PATH é obrigatório em produção',
    )
  })
})
