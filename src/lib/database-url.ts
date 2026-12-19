const DEFAULT_LOCAL_DATABASE_URL = 'file:local.db'

type ResolveDatabaseUrlInput = {
  nodeEnv?: string
  databasePath?: string
  databaseUrl?: string
}

function sqliteUrlFromPath(path: string) {
  if (path.startsWith('file:')) return path
  return `file:${path}`
}

export function resolveDatabaseUrl({
  nodeEnv,
  databasePath,
  databaseUrl,
}: ResolveDatabaseUrlInput) {
  const configuredPath = databasePath?.trim()
  if (configuredPath) return sqliteUrlFromPath(configuredPath)

  const configuredUrl = databaseUrl?.trim()
  if (configuredUrl) {
    if (!configuredUrl.startsWith('file:')) {
      throw new Error(
        `DATABASE_URL precisa apontar para um arquivo SQLite local (file:/caminho/arquivo.db). Recebido: ${configuredUrl}`,
      )
    }
    return configuredUrl
  }

  if (nodeEnv === 'production') {
    throw new Error(
      'DATABASE_PATH é obrigatório em produção. Defina o caminho de um arquivo SQLite antes de iniciar a aplicação.',
    )
  }

  return DEFAULT_LOCAL_DATABASE_URL
}

export { DEFAULT_LOCAL_DATABASE_URL }
