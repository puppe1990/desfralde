# Desfralde — Vivências Azuis

SaaS de PECS para desfralde de crianças autistas.

A mãe ou o pai cria a conta, passa por um wizard (responsáveis, crianças, terapeuta/professora) e monta o avatar da criança (pele, cabelo, gênero). Cada criança ganha um quadro com pedidos, rotina falada, passo a passo e estrelas.

```
conta → família → criança → quadro PECS
                          → diário (xixi/cocô)
                          → estrelas
```

## Rodar

```bash
cp .env.example .env
npm install
npm run ci
npm run dev
```

Abre http://localhost:3000. Usa SQLite em arquivo: `local.db` por padrão.

Um comando de verificação: `npm run ci` (Prettier, ESLint, Vitest).

## Produção (SQLite no Cleat)

App `desfralde` em `desfralde.apps.gestaobem.com` (runtime `node`; o Nitro gera
`.output/server/index.mjs`). Variáveis:

```
DATABASE_PATH=/opt/desfralde/data/app.db
NODE_ENV=production
SESSION_SECRET=...   # ≥ 32 caracteres
```

O diretório do arquivo é criado se não existir. No Cleat o banco fica em
`/opt/desfralde/data/app.db` com o addon `litestream`. O arquivo precisa estar
em disco persistente: Functions serverless (Netlify) não mantêm o banco entre
invocações e deploys.

Deploy: `cleat__deploy app=desfralde ref=main`.

## Testes

```bash
npm test
```

O domínio (pack PECS, nome, estrelas, cursor da rotina) e o repositório (seed por criança, estrelas isoladas) rodam em SQLite `:memory:` via `openMemoryDesfraldeStore()`.

## Stack

- **TanStack Start** — rotas, SSR e server functions
- **Nitro** — build de produção (`.output/server/index.mjs`)
- **SQLite** (via `@libsql/client` em arquivo) — persistência das crianças, cartas e estrelas
- **Drizzle** — queries tipadas
- **Vitest** — TDD
- **PWA** — `public/manifest.webmanifest` + `public/sw.js` (produção)

Regras para agentes: `AGENTS.md`.
