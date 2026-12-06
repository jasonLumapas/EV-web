# Arc Motors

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
