# Contributing to Mandate

Thanks for helping make delegated purchasing safer and easier to understand. Mandate is an early prototype; contributions should preserve the boundary between a product demonstration and a production financial system.

## Before you start

- Read [the README](README.md) for the current scope and limitations.
- Read [SECURITY.md](SECURITY.md) before reporting a vulnerability.
- For a large change, open an issue first so the intended behavior and trust boundary are clear.
- Do not include real wallet addresses, customer data, invoices, secrets, or production logs in issues, tests, screenshots, or pull requests.

## Development setup

Requirements: Node.js 22.x and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. The workspace is a sample-only prototype: forms are not persisted, the evaluation endpoint fails closed, and no wallet or payment is connected.

## Quality checks

Run these before submitting changes:

```bash
npm run lint
npm run typecheck
npm run build
```

The browser and API smoke tests expect a built application to be running at `http://127.0.0.1:3000`:

```bash
npm run build
npm run start
# In a second terminal:
npm test
```

The GitHub Actions workflow runs the same checks and launches the production build for browser tests.

## Pull request expectations

- Explain the problem, the behavior change, and how you tested it.
- Include screenshots for visual changes; use sample data only.
- Update the README or related documentation when behavior, setup, routes, or limitations change.
- Add focused tests for new behavior and security boundaries.
- Keep changes small, typed, accessible, and consistent with existing patterns.
- Do not claim that a payment, permission, approval, or saved record exists unless a trusted server and external system confirmed it.
- Do not add a credential, private key, seed phrase, or real transaction identifier.

## Security-sensitive changes

Authentication, authorization, persistence, policy evaluation, and wallet execution must be designed as one coherent trust boundary. Never derive an approval from client-submitted policy facts. Require server-side ownership checks and authoritative records, use explicit human authorization for high-impact actions, and fail closed when any check is unavailable. Discuss a proposal with maintainers before implementing live financial flows.

## Design and assets

Design references may inform hierarchy, spacing, and interaction patterns. Do not copy protected artwork, source code, paid templates, or proprietary assets. Document external references and use original implementation and assets.

## License

By contributing, you agree that your contributions are licensed under the repository's [Apache License 2.0](LICENSE).
