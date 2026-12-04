# Mandate

![Prototype](https://img.shields.io/badge/stage-prototype-d69e2e)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232a?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-Apache--2.0-blue)

> **Give your agent a budget. Not the keys.**

Mandate is an open-source prototype exploring controlled purchasing for autonomous agents. It brings policy, supplier context, human review, and delegated-wallet boundaries into one clear experience—so small teams can imagine faster routine buying without pretending that “the agent said yes” is a security model.

**Important:** this repository is a product and policy-engine prototype. It is not production-ready and must not be used to approve or execute real payments. There is no login, persistent database, live session verification, wallet connection, or payment execution. The purchase evaluation API intentionally fails closed with HTTP `503` until trusted authorization and policy sources exist.

## Table of contents

- [The short version](#the-short-version)
- [Why Mandate exists](#why-mandate-exists)
- [The product promise](#the-product-promise)
- [What works today](#what-works-today)
- [What is deliberately not live](#what-is-deliberately-not-live)
- [Who this is for](#who-this-is-for)
- [Product principles](#product-principles)
- [A purchase workflow](#a-purchase-workflow)
- [Architecture at a glance](#architecture-at-a-glance)
- [Trust boundaries and security model](#trust-boundaries-and-security-model)
- [Threat model and known limitations](#threat-model-and-known-limitations)
- [Product tour](#product-tour)
- [Screenshot gallery](#screenshot-gallery)
- [Design direction and references](#design-direction-and-references)
- [Technology](#technology)
- [Repository map](#repository-map)
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Available commands](#available-commands)
- [Testing and verification](#testing-and-verification)
- [Purchase evaluation API](#purchase-evaluation-api)
- [Altana integration boundary](#altana-integration-boundary)
- [Configuration and secrets](#configuration-and-secrets)
- [Deployment guidance](#deployment-guidance)
- [Production-readiness checklist](#production-readiness-checklist)
- [Privacy and data handling](#privacy-and-data-handling)
- [Accessibility and responsive design](#accessibility-and-responsive-design)
- [Contributing](#contributing)
- [Code of conduct](#code-of-conduct)
- [Security reporting](#security-reporting)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## The short version

| Question | Answer |
|---|---|
| What is Mandate? | A prototype for policy-guided purchasing delegation. |
| What problem does it explore? | Giving agents useful authority without handing them unrestricted credentials. |
| Can I connect a wallet? | No. The workspace has no live integrations or stored records. |
| Can it send a payment? | No. There is no execution endpoint or live transaction integration. |
| Does it save purchases, suppliers, or settings? | No. The workspace has no persistent data store. |
| Is the evaluation endpoint active? | No. It returns `503 POLICY_EVALUATION_NOT_CONFIGURED`. |
| Is it ready for real funds or production? | Absolutely not. See [production-readiness checklist](#production-readiness-checklist). |

## Why Mandate exists

Autonomous agents are becoming capable of finding products, comparing options, and completing routine work. But financial delegation often still looks like one of two bad choices:

1. **Keep every decision manual.** Owners become the approval queue for every low-risk purchase and lose time to repetitive work.
2. **Hand over a powerful credential.** A shared login, API key, or unrestricted wallet gives an agent far more authority than a single purchase requires.

Neither option is a good foundation for trust. Small businesses need the speed of delegation and the clarity of control at the same time.

Mandate explores a third path: define what an agent may request, validate those requests against explicit rules, route exceptions to a person, and keep the wallet's permissions separate from application policy. The goal is not “AI that can spend.” The goal is **bounded authority that a business can understand, verify, and revoke**.

## The product promise

Mandate is designed around the questions an owner should be able to answer before delegating:

- **Who can receive funds?** A supplier record should identify an expected recipient, and a request should match it.
- **What can be purchased?** Categories and tokens should be intentionally allowlisted.
- **How much can be spent?** Per-purchase and aggregate limits should be checked against trusted records.
- **When does a person step in?** Thresholds and exceptions should be visible before execution.
- **What authority does the agent hold?** Wallet permissions should be narrow, time-bounded, verifiable, and revocable.
- **What happened?** A decision should have understandable evidence; a payment should be called confirmed only after independent chain verification.

These are product goals, not claims that the current prototype enforces every item. The distinction matters: the app makes the intended workflow visible while explicitly disabling the part that would otherwise look like a real authorization.

## What works today

- Responsive public product pages and an unconfigured workspace.
- Clear unavailable states where storage, identity, or live integrations are missing.
- A standalone deterministic policy function in `src/server/policies/evaluatePurchase.ts`.
- A server-side Altana adapter boundary that validates private-key format before creating a signer; it does not fetch or verify live session state.
- Runtime dependencies and project structure for a future integration, without claiming that those integrations are complete.
- Static build, lint, type-check, and browser/API smoke-test commands.
- A GitHub Actions workflow for repeatable CI.
- Fail-closed HTTP behavior from the public policy-evaluation route.

The workspace contains no seeded purchase, supplier, policy, account, or activity records.

## What is deliberately not live

The following features are **not implemented**:

- Authentication, user identity, workspace membership, or authorization.
- Persistent storage for suppliers, policies, purchases, activity, or settings.
- Server-side lookup of policy, invoice uniqueness, budgets, or supplier ownership.
- Trusted session verification, grant, or revocation against Altana or Celo.
- Transaction construction, signing, submission, confirmation, or recovery.
- Production monitoring, backups, audit retention, or incident response staffing.

Workspace actions are unavailable until their required services are configured. No button or API route in this prototype creates a record or transfers funds. The evaluation route returns a `503` response rather than trusting client-provided facts to authorize a request.

## Who this is for

- **Small businesses** considering how routine supplier buying could be delegated safely.
- **Product and design teams** exploring owner controls, human review, and policy explainability.
- **Developers** building a secure purchasing workflow and looking for a typed starting point.
- **Researchers and reviewers** interested in the boundary between agent autonomy and financial authority.

It is not a wallet, custody service, accounting system, ERP, bank, payment processor, or financial adviser.

## Product principles

1. **Least authority.** Grant only the narrow capability a task needs, for only as long as it needs it.
2. **Policy before action.** Evaluate against trusted, owner-controlled records before any irreversible action.
3. **Fail closed.** Missing, stale, contradictory, or unverifiable facts must stop the flow.
4. **Separate enforcement layers.** Application policy and onchain wallet permissions solve different problems; neither substitutes for the other.
5. **Humans own exceptions.** High-impact, unusual, or uncertain requests need an accountable review path.
6. **Evidence over magic.** Explain which checks passed, which failed, and what was actually confirmed.
7. **No success-shaped fiction.** A UI must not imply that a save, approval, revocation, or transaction succeeded when it did not.
8. **Privacy by restraint.** Collect and retain only the data the real workflow requires.

## A purchase workflow

A production implementation should make each step explicit:

1. An owner creates a purchasing policy and an approved supplier record.
2. An owner authorizes a narrowly scoped, time-limited wallet session.
3. An agent submits a purchase request with amount, category, invoice evidence, token, and recipient.
4. An authenticated server resolves the caller's workspace and loads the authoritative supplier, policy, budget, invoice, and session records.
5. A deterministic evaluator produces an explainable decision. Missing trusted data means no approval.
6. A person reviews requests that exceed policy or match a manual-approval rule.
7. A separate execution service checks the onchain permission again, submits only an authorized transaction, and verifies the result.
8. The system records evidence only after the outcome is confirmed and keeps a safe path to revoke authority.

**In this repository, steps 1–8 are not connected to production services. The workspace contains no seeded records.**

## Architecture at a glance

```mermaid
flowchart LR
    U[User / browser] --> UI[Next.js workspace UI]
    UI -->|POST| API[Purchase evaluation route]
    API -->|503 POLICY_EVALUATION_NOT_CONFIGURED| STOP[Fail closed]

    PURE[Standalone deterministic policy function] -. not wired to API .-> API
    ALT[Altana adapter] -->|validates supplied key format| SIGNER[Signer factory]
    ALT -. no live lookup or transaction .-> CHAIN[(Celo / Altana)]

    TRUST[Future trusted services] -. not implemented .-> API
    TRUST -. future integration .-> CHAIN
```

### Request/data flow today

- Public routes render product information.
- Workspace pages show unavailable or empty states; records are not seeded or persisted.
- `POST /api/purchases/evaluate` returns an explicit unavailable response without producing a decision.
- `evaluatePurchase()` is a pure policy calculation helper; it is not connected to an authenticated data source.
- `AltanaAdapter.getSessionStatus()` returns `unknown`. No route consumes it as proof of permission.
- There is no database connection, login system, or transaction executor in this codebase.

## Trust boundaries and security model

| Boundary | Intended responsibility | Current state |
|---|---|---|
| Browser | Show workspace status and product information | No records; browser values are untrusted |
| Identity and workspace authorization | Identify the owner and scope all records | Not implemented |
| Policy service | Load trusted rules and evaluate requests | Pure function exists; API is disabled |
| Supplier and invoice records | Verify recipient identity and prevent duplicates | Not persisted or checked |
| Budget service | Calculate current spend without race conditions | Not implemented |
| Altana session | Enforce time and spend limits onchain | Adapter stub; status remains unknown |
| Execution service | Sign, submit, and verify an allowed payment | Not implemented |
| Audit store | Preserve attributable decision and execution evidence | Not implemented |

Security rules for future work:

- Never treat a client-supplied `true` value or spending limit as an authorization fact.
- Resolve every lookup through an authenticated owner/workspace boundary.
- Check invoice uniqueness and budget atomically with reservation/execution to prevent races and replay.
- Verify destination, token, chain, expiry, revocation, and spend allowance independently.
- Do not trust a cached “active” badge as authorization for a new transaction.
- Use a human approval mechanism for configured exceptions and high-impact operations.
- Redact secrets and personal data from logs and telemetry.
- Record “confirmed” only after the transaction receipt and expected onchain effects are independently checked.

See [SECURITY.md](SECURITY.md) for reporting and [PRIVACY.md](PRIVACY.md) for the current technical privacy notice.

## Threat model and known limitations

### Assets worth protecting in a future production system

- Owner and agent signing credentials.
- Business funds and wallet permissions.
- Supplier payment destinations and invoice documents.
- Workspace identity, policies, budgets, and audit history.
- Availability and integrity of the purchase workflow.

### Relevant threats

- Forged purchase details or policy facts from an untrusted browser.
- Cross-workspace access or unauthorized policy changes.
- Duplicate invoice/replay and concurrent spending-limit bypass.
- Supplier address substitution, token/chain mismatch, or malicious approvals.
- Stolen or over-scoped agent keys and sessions that outlive their intended task.
- Confusing UI states that imply a payment or revocation occurred when it did not.
- Sensitive data in logs, backups, screenshots, environment variables, or browser bundles.

### What this prototype does about them

It clearly marks unavailable integrations and missing data, validates signer-key format at the adapter boundary, adds basic browser security headers, and makes the public evaluation endpoint fail closed. These steps reduce misleading behavior; **they do not provide authentication, payment security, or production readiness**.

## Product tour

### Public experience

| Page | Route | Purpose |
|---|---|---|
| Landing | `/` | Product motivation, workflow, principles, and prototype disclaimer |
| Product | `/product` | Intended product capabilities |
| How it works | `/how-it-works` | Intended request-to-payment flow and current limitations |
| Security | `/security` | Explicit security boundary and fail-closed behavior |
| Developers | `/developers` | Architecture and local development entry point |
| About | `/about` | Product mission and principles |
| Privacy | `/privacy` | Current prototype data-handling summary |
| Terms | `/terms` | Prototype use limitations |
| Contact | `/contact` | Maintainer contact path (requires repository URL configuration) |

### Workspace

| Page | Route | Purpose |
|---|---|---|
| Dashboard | `/app` | Workspace connection and data availability |
| Purchases | `/app/purchases` | Empty state; purchase storage is not configured |
| New purchase | `/app/purchases/new` | Unavailable until trusted data sources exist |
| Purchase detail | `/app/purchases/:id` | Not found; no purchase records are stored |
| Suppliers | `/app/suppliers` | Empty state; supplier storage is not configured |
| Add supplier | `/app/suppliers/new` | Unavailable until storage is configured |
| Policies | `/app/policies` | Empty state; policy storage is not configured |
| New policy | `/app/policies/new` | Unavailable until storage is configured |
| Agent | `/app/agent` | No agent or policy source connected |
| Permissions | `/app/permissions` | Live session lookup and revocation are unavailable |
| Activity | `/app/activity` | No audit log is configured |
| Settings | `/app/settings` | No account or settings store is configured |

The `/app` area is not authenticated and does not persist data. Do not enter private information.

## Screenshot gallery

The screenshots in `docs/screenshots/` show the local prototype, not a live production deployment. Workspace views contain no seeded business records.

### Public pages

| Landing | Product |
|---|---|
| ![Mandate landing page](docs/screenshots/01-landing.png) | ![Mandate product page](docs/screenshots/02-product.png) |

| Workflow | Security |
|---|---|
| ![How Mandate is intended to work](docs/screenshots/03-how-it-works.png) | ![Mandate security page](docs/screenshots/04-security.png) |

### Workspace pages

| Dashboard | Purchases |
|---|---|
| ![Workspace status](docs/screenshots/06-app-dashboard.png) | ![Purchases empty state](docs/screenshots/07-purchases.png) |

| New purchase | Purchase detail |
|---|---|
| ![Unavailable purchase request](docs/screenshots/08-new-purchase.png) | ![No purchase detail](docs/screenshots/09-purchase-detail.png) |

| Suppliers | Add supplier |
|---|---|
| ![Suppliers empty state](docs/screenshots/10-suppliers.png) | ![Supplier management unavailable](docs/screenshots/11-add-supplier.png) |

| Policies | New policy |
|---|---|
| ![Policies empty state](docs/screenshots/12-policies.png) | ![Policy management unavailable](docs/screenshots/13-new-policy.png) |

| Agent | Permissions |
|---|---|
| ![Agent unavailable](docs/screenshots/14-agent.png) | ![Permission status unavailable](docs/screenshots/15-permissions.png) |

| Activity | Settings |
|---|---|
| ![Activity empty state](docs/screenshots/16-activity.png) | ![Settings unavailable](docs/screenshots/17-settings.png) |

## Design direction and references

The visual system aims for calm financial software: clear type hierarchy, generous whitespace, restrained green accents, strong status contrast, and a desktop dashboard that remains usable on small screens. The design is original; references inform hierarchy and interaction principles, not copied layouts or assets.

Research notes and source links are documented in [docs/DESIGN_REFERENCES.md](docs/DESIGN_REFERENCES.md). The requested Dribbble search was not readable through the available page fetch; Godly redirected to Recent.design, and Awwwards' finance gallery was accessible. No external images, paid templates, or protected implementation code were copied into the product.

## Technology

- Next.js App Router 16
- React 19
- TypeScript with strict checks
- Tailwind CSS 4 import and project CSS design system
- Lucide icons
- `@altananetwork/sdk` boundary and Viem dependency are present, but live wallet behavior is not wired
- Playwright browser smoke tests
- GitHub Actions CI

Unused SQLite, Drizzle, animation, schema-validation, and direct Viem dependencies were removed to keep clean installs smaller and avoid native-build surprises. The Altana SDK may still bring its own transitive dependencies. No database or production service is configured.

## Repository map

```text
mandate/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── DESIGN_REFERENCES.md
│   └── screenshots/
│       ├── 01-landing.png
│       ├── 02-product.png
│       ├── 03-how-it-works.png
│       ├── 04-security.png
│       ├── 05-developers.png
│       ├── 06-app-dashboard.png
│       ├── 07-purchases.png
│       ├── 08-new-purchase.png
│       ├── 09-purchase-detail.png
│       ├── 10-suppliers.png
│       ├── 11-add-supplier.png
│       ├── 12-policies.png
│       ├── 13-new-policy.png
│       ├── 14-agent.png
│       ├── 15-permissions.png
│       ├── 16-activity.png
│       └── 17-settings.png
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── scripts/
│   ├── capture-screenshots.mjs
│   └── test-features.mjs
├── src/
│   ├── app/
│   │   ├── [slug]/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   ├── health/
│   │   │       └── route.ts
│   │   │   └── purchases/
│   │   │       └── evaluate/
│   │   │           └── route.ts
│   │   ├── app/
│   │   │   ├── activity/
│   │   │   │   └── page.tsx
│   │   │   ├── agent/
│   │   │   │   └── page.tsx
│   │   │   ├── permissions/
│   │   │   │   └── page.tsx
│   │   │   ├── policies/
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── purchases/
│   │   │   │   ├── [id]/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── settings/
│   │   │   │   └── page.tsx
│   │   │   ├── suppliers/
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── lib/
│   │   └── altana/
│   │       └── adapter.ts
│   └── server/
│       └── policies/
│           └── evaluatePurchase.ts
├── .gitignore
├── AGENTS.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── eslint.config.mjs
├── LICENSE
├── next.config.ts
├── package-lock.json
├── package.json
├── PRIVACY.md
├── README.md
├── SECURITY.md
└── tsconfig.json
```

Generated directories such as `node_modules/` and `.next/` are excluded.

## Requirements

- Node.js 22.x (pinned in `package.json` and CI).
- npm.
- Chromium for Playwright browser checks. The CI workflow installs it; local installation instructions are below.

## Quick start

```bash
npm ci
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). Explore the public product pages and workspace status. No account, wallet, or environment file is required.

For browser tests, install Chromium once:

```bash
npx playwright install chromium
```

Never paste a real private key, seed phrase, invoice, supplier record, or personal data into the app.

## Available commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run build` | Create the optimized production build |
| `npm run start` | Serve the built app |
| `npm test` | Run browser and API smoke tests against `127.0.0.1:3000` |
| `npm run test:features` | Alias for the browser/API smoke tests |
| `npm run screenshots` | Capture the documented routes into `docs/screenshots/` |

`npm test` and `npm run screenshots` require the application to be running at `http://127.0.0.1:3000`. To run tests locally:

```bash
npm run build
npm run start
```

In another terminal:

```bash
npm test
```

The tests cover public navigation, empty workspace states, not-found purchase records, and fail-closed behavior for forged evaluation facts. They do not prove production authorization, chain behavior, or deployment security.

## Testing and verification

The GitHub Actions workflow runs:

1. `npm ci`
2. `npm audit --audit-level=moderate`
3. `npm run lint`
4. `npm run typecheck`
5. `npm run build`
6. Chromium-backed browser and API smoke tests against the production build

Run the audit, lint, type-check, and build before submitting a change. The smoke tests require a running built app as described above.

The deterministic helper can be reviewed at `src/server/policies/evaluatePurchase.ts`. Its return value must not be used to authorize payments until callers load and validate trusted server-side records and a complete security model exists.

## Purchase evaluation API

### `GET /api/health`

Returns HTTP `200` with `{"status":"ok"}` when the application is available. This endpoint checks app availability only; it does not verify a database, authentication, payment service, or purchase-evaluation capability.

### `POST /api/purchases/evaluate`

This route is intentionally unavailable. It responds with HTTP `503` and never evaluates request data:

```json
{
  "error": "Authoritative policy evaluation is not configured.",
  "code": "POLICY_EVALUATION_NOT_CONFIGURED",
  "approvalAuthority": "none"
}
```

It does not accept a client-composed request as an authoritative decision. A future implementation must require authentication, enforce workspace ownership, retrieve policy and purchase facts from trusted storage, check spend and invoice uniqueness safely under concurrency, and verify the wallet session independently. Add negative authorization tests before returning any approval.

## Altana integration boundary

`src/lib/altana/adapter.ts` constructs an SDK client and validates a private-key-shaped input before calling the signer helper. The key must be supplied by a future server-side caller; the adapter does not read environment variables. `getSessionStatus()` returns `unknown`. The app does not grant, verify, revoke, or execute a session.

The documented user experience separates application-level rules (such as supplier and invoice checks) from wallet-level permissions (such as spend limits and expiry). That separation is architectural intent—not proof that either enforcement path is active.

Official references for future integration:

- [Altana SDK setup](https://docs.altana.network/sdk/setup)
- [Granting a session](https://docs.altana.network/sdk/grant-session)
- [Revoking a session](https://docs.altana.network/sdk/revoke-session)
- [Altana SDK repository](https://github.com/altananetwork/altana-sdk)

Read and pin the SDK version's current documentation before implementing a live flow.

## Configuration and secrets

No environment variables are required for the current prototype. There is no `.env.example` because the app has no configured server integration.

Do not:

- add a private key, seed phrase, RPC secret, or API credential to source control;
- place secrets in `NEXT_PUBLIC_*` variables, client components, screenshots, or build output;
- use a test key with real funds or reuse a production key for development;
- treat key-format validation as proof that a signer is authorized.

Future deployment secrets must be stored in the hosting provider's secret manager, restricted to the minimum required service, and rotated under a documented incident plan.

## Deployment guidance

The application can be built and served as a standard Next.js Node application:

```bash
npm ci
npm run build
npm run start
```

This proves only that the UI can be served. No hosting provider, domain, production database, identity provider, secrets manager, or deploy workflow is configured in this repository. A successful build is **not** a production security review and must not be presented as a live payment product.

Before public deployment, configure the actual repository URL and maintainer contacts, review the host's log and retention practices, set the correct privacy notice, and test the deployment's security headers and behavior.

## Production-readiness checklist

Do not enable real funds until every relevant item is implemented, reviewed, and tested:

- [ ] Threat model and security review for the actual deployment architecture.
- [ ] Authentication with strong account recovery and secure session handling.
- [ ] Server-side workspace isolation and owner authorization for every read/write.
- [ ] Persistent data model, migration strategy, encryption, backup, restore, and retention.
- [ ] Trusted supplier ownership, recipient verification, invoice deduplication, and category policy.
- [ ] Atomic spend reservation and concurrency protection for daily and per-purchase caps.
- [ ] Real Altana grant, expiry, scope, status, and revocation verification.
- [ ] Correct chain, token, recipient, amount, and wallet permission checked at execution time.
- [ ] Human approval flow with identity, authorization, replay protection, and audit evidence.
- [ ] Transaction submission, receipt verification, failure recovery, and idempotency.
- [ ] Key management with rotation, least privilege, access logs, and incident response.
- [ ] Rate limits, request size limits, abuse monitoring, alerting, and operational runbooks.
- [ ] Privacy notice, terms, retention disclosures, and jurisdiction-specific legal review.
- [ ] Accessibility, responsive behavior, and assistive-technology testing.
- [ ] Staging rehearsal, production-like tests, backup restore drill, and rollback plan.
- [ ] Independent security assessment and explicit business risk acceptance.

## Privacy and data handling

The prototype has no login, persistent business data, form submission, analytics, wallet connection, or transaction integration. The hosting provider may independently process standard request/security logs. Do not submit real business, personal, supplier, or financial information.

Read [PRIVACY.md](PRIVACY.md) for the current technical notice. It must be revised by the deployment operator before real data collection; it is not legal advice.

## Accessibility and responsive design

The UI includes visible keyboard focus, semantic navigation landmarks, mobile workspace navigation labels, responsive layouts, and reduced-motion handling. These are implementation efforts, not a formal accessibility certification. Please report issues with a route, viewport, keyboard steps, and assistive technology where possible.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Keep changes focused, add tests for behavior, document limitations, and do not add seeded business records.

## Code of conduct

Participation in the project is covered by the [Code of Conduct](CODE_OF_CONDUCT.md). Please keep discussions respectful and protect personal information and security disclosures.

## Security reporting

Do not post exploitable vulnerabilities, secrets, or real user data in public issues. Follow the private reporting guidance in [SECURITY.md](SECURITY.md). There is no staffed security response SLA at this prototype stage.

## License

Mandate is made available under the [Apache License 2.0](LICENSE). Third-party dependencies and referenced trademarks remain subject to their own licenses and terms.

## Acknowledgements

Mandate is built with Next.js, React, TypeScript, Tailwind CSS, Lucide, Playwright, and the Altana SDK. Product-design research draws on public inspiration galleries, including Dribbble, Godly/Recent.design, and Awwwards, for broad visual principles only. No protected template source or gallery artwork is included.
