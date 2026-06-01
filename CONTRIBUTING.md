# Contributing

Thanks for your interest in contributing.

## Local setup

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm lint
pnpm build
```

## Guidelines

- Keep utilities framework-agnostic.
- Do not add project secrets, `.env` files, credentials, or private business logic.
- Add tests for new behavior.
- Keep exports stable and documented.
