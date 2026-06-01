# Safrni Utils

Shared TypeScript utilities extracted from the Safrni ride-booking platform.

This package contains small, framework-agnostic utilities that can be used in Node.js, web, React, and React Native projects.

## Features

- Currency and number formatting helpers
- String normalization helpers
- Date helpers
- Object helpers
- TypeScript declarations
- Tests with Vitest
- Linting and formatting with Biome

## Install

```bash
pnpm add safrni-utils
```

## Usage

```ts
import { formatCurrency, toKebabCase } from "safrni-utils";

formatCurrency(25, { currency: "USD" });
toKebabCase("Safrni Shared Utils");
```

## Development

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

## License

MIT
