# web3-tool-warehouse

Monorepo of small Web3/crypto utilities (“tools”) with:

- `service/`: **Fastify + TypeScript** API
- `client/`: **React + Vite** UI

## Install

```bash
npm install
```

## Run (dev)

In two terminals:

```bash
npm -w service run start:dev
```

```bash
npm -w client run start:dev
```

The client dev server proxies `/api` to `http://localhost:3000` (see `client/vite.config.ts`).

## Crypto profit calculator

- API: `POST /api/tools/crypto-profit/calculate`
- UI: open the client and use the form

## ENS availability checker

- API: `POST /api/tools/ens-availability/check`
- UI: open the client and use the form
- Server env required: `ETH_RPC_URL` (Ethereum mainnet RPC URL)

## Keccak256 hash generator

- API: `POST /api/tools/keccak256/hash`
- UI: open the client and use the form

## Base64 ↔ hex converter

- API: `POST /api/tools/base64-hex/convert`
- UI: open the client and use the form

# web3-tool-warehouse

Multiple small Web3/crypto utilities (tools) served from one **Fastify + TypeScript** API.

## Run

```bash
npm run dev
```

- Health: `GET /health`
- Tools list: `GET /api/tools`
- Crypto profit calculator: `POST /api/tools/crypto-profit/calculate`

Example request:

```bash
curl -s -X POST "http://localhost:3000/api/tools/crypto-profit/calculate" \
  -H "content-type: application/json" \
  -d '{
    "buyPrice": 100,
    "sellPrice": 120,
    "quantity": 2,
    "buyFeePercent": 0.1,
    "sellFeePercent": 0.1
  }' | jq
```

## Code structure (add more tools here)

- `src/server.ts`: process entrypoint (listen host/port)
- `src/app.ts`: Fastify app builder (registers `/api` and tools)
- `src/tools/index.ts`: tool registry (register all tool plugins)
- `src/tools/<tool-id>/`: each tool as a Fastify plugin under `/api/tools/<tool-id>`


