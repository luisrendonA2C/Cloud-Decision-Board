# Tech Stack

## Core

| Layer | Technology | Version |
|-------|-----------|---------|
| UI Framework | React | 18+ |
| Build Tool | Vite | latest |
| Language | TypeScript | strict mode |
| Styling | Tailwind CSS | 3 (dark mode enabled) |
| Animation | Framer Motion | 10+ |
| Icons | Lucide React | latest |
| Routing | State-based (NavigationContext) | — |

## Testing

| Tool | Purpose |
|------|---------|
| Vitest | Test runner (jsdom environment) |
| React Testing Library | Component testing |
| fast-check | Property-based testing |

## Commands

```bash
# Install dependencies
npm install

# Dev server
npm run dev

# Build for production
npm run build

# Run tests
npm run test

# Run tests once (no watch)
npx vitest --run
```

## Key Conventions

- No backend or network calls — all data from static TypeScript modules in `src/data/`
- Tailwind for all styling — no CSS modules or styled-components
- Framer Motion for all animations and screen transitions
- Type-safe throughout — interfaces defined in `src/types/index.ts`
- Design tokens centralized in `src/styles/theme.ts`
- Property-based tests use `fc.assert(property, { numRuns: 100 })` minimum
