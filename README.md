# Trimify

Trimify is a salon discovery, booking, and management platform for Ghana. This npm workspaces monorepo contains separate web and mobile apps, a shared Convex backend, and small shared JavaScript packages.

## Requirements

- Node.js 22.13 or newer
- npm 10.9 or newer

Use `.nvmrc` with `nvm` to select Node.

## Getting started

1. Copy the development example from `apps/web` or `apps/mobile` into that app as `.env.development.local`. The root environment examples hold the shared Convex deployment value.
2. Run `npm install`.
3. Start `npm run dev:web`, `npm run dev:mobile`, or `npm run dev:convex`.

Never commit real credentials. Configure separate development, staging, and production values in each deployment environment.

## Workspaces

- `apps/web`: Next.js 16 with JavaScript and the App Router
- `apps/mobile`: Expo SDK 57 with JavaScript and NativeWind 4
- `convex`: Convex schema and backend functions
- `packages/validation`: shared Zod schemas
- `packages/constants`: shared app constants
- `packages/design-tokens`: shared semantic colors, spacing, and typography

Web and mobile keep their UI implementations separate. Shared packages contain framework-neutral values and validation only.

## Quality commands

- `npm run lint`
- `npm run format`
- `npm run format:check`
- `npm run build:web`
- `npm run build:mobile`

GitHub Actions runs linting, formatting checks, and production builds for both apps on pull requests and pushes to `main`.
