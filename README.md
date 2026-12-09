# EV Motors

A responsive electric vehicle store built with the Next.js App Router, React and TypeScript.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Requires Node.js 20.9 or newer. Open `http://localhost:3000`. Use `npm.cmd run build` for a production build and `npm.cmd run typecheck` for TypeScript checks.

## Pages

- `/` — home, featured inventory, buying journey, promotion and newsletter sign-up
- `/vehicles` — filterable inventory
- `/vehicles/[slug]` — vehicle details, specifications and contact links
- `/offers` — promotion cards
- `/about` — store story, values and contact information

## Structure

- `src/domain` — vehicle model and repository contract
- `src/application` — catalog use cases
- `src/infrastructure` — in-memory catalog adapter and dependency wiring
- `src/app` — routes, metadata and global styles
- `src/components` — shared presentation and interactive client components

The in-memory catalog is deliberately replaceable: implement `VehicleRepository` for a real inventory source, then change the dependency wiring. Prices, offer amounts, address, contact information and catalog entries are example content. Newsletter submission currently demonstrates the interaction only; connect it to a backend before collecting addresses.

## Store chat and RAG

The floating EV Motors assistant uses Qdrant for persistent vector retrieval and Groq for answer generation. The knowledge base is built from the same catalog, store profile, buying steps and offer data used by the pages. Answers include links to the source pages and are instructed to defer when the site does not contain an answer. Text embeddings are generated locally with `Xenova/all-MiniLM-L6-v2`, so no separate embedding API key is needed.

On Windows, run local Qdrant in Docker with `npm run qdrant:local` (Docker Desktop must be installed and running). This starts a persistent server on port 6333; stop it with `docker compose stop qdrant`. Add `QDRANT_URL=http://localhost:6333` to `.env.local`, along with `GROQ_API_KEY` and `GROQ_CHAT_MODEL`. The first embedding request downloads the small local model; the app caches it under `.cache` locally and `/tmp` on Vercel. Keep all keys server-side; never use a `NEXT_PUBLIC_` variable for secrets.

The chat route syncs changed catalog documents to the Qdrant collection before vector search. For Vercel staging, Qdrant must run as a separate, reachable service; `localhost` points to the Vercel function itself. Set `QDRANT_URL` to the Qdrant endpoint and `QDRANT_API_KEY` to its API key. The app sends that key in Qdrant's `api-key` header.
