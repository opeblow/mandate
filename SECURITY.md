# Security policy

## Current status

Mandate is a prototype and is **not safe for real funds or production purchasing**. It has no authentication, authorization, trusted database, server-side session verification, or payment execution. The purchase evaluation API intentionally fails closed with HTTP 503 until an authoritative backend exists. The sample UI must not be treated as evidence of a real approval, permission, transaction, or saved record.

## Supported versions

There are no production-supported releases yet. Please report security issues against the latest default-branch version.

## Reporting a vulnerability

Please do not publish an exploitable vulnerability in a public issue. Use the repository host's private vulnerability-reporting feature or contact the maintainers privately. Include:

- affected file, route, or component;
- impact and realistic preconditions;
- a minimal, non-destructive reproduction against a local copy;
- any suggested mitigation.

Do not include real credentials, private keys, seed phrases, customer records, or third-party data. If private reporting is not enabled, ask a maintainer to configure a private contact before sending sensitive details.

Maintainers should acknowledge reports, investigate in a controlled environment, and coordinate a fix and disclosure timeline with the reporter. This project has no staffed security response SLA.

## Security expectations for contributions

- Treat all browser input as untrusted.
- Never let client-supplied booleans or limits authorize a payment.
- Read suppliers, policies, budgets, invoice uniqueness, and session status from trusted, authorized server-side sources.
- Fail closed if policy, identity, wallet permission, expiry, or revocation status cannot be verified.
- Keep credentials server-side, minimally scoped, and out of logs and client bundles.
- Record a transaction as complete only after independently verifying its onchain result.
- Add tests for authorization boundaries and negative cases before enabling any live flow.
