# Privacy notice

**Last updated: December 3, 2026**

Mandate is currently an early-stage software prototype. This notice describes the application code in this repository; it is not a statement about every hosting provider, fork, or future deployment.

## What the prototype does

- It has no sign-in, user account, or connected-wallet flow.
- Its forms update local interface state only. They do not send form contents to an application API or save records.
- Its purchase-evaluation endpoint returns `503 POLICY_EVALUATION_NOT_CONFIGURED`; it does not evaluate a submitted request.
- It does not include analytics, advertising pixels, or a marketing tracker.
- It does not request, store, or transmit private keys or seed phrases.

Do not enter real names, supplier details, invoice references, wallet credentials, personal information, or financial information into this demo.

## Hosting and operational data

If you access a hosted copy, the hosting provider, CDN, DNS provider, and other infrastructure operators may process IP addresses, request metadata, and security logs under their own terms and retention settings. Repository code does not configure or control those provider practices. The operator must identify its providers, log retention, jurisdiction, and contact details before using this notice for a public production service.

## External services and blockchain

The prototype does not submit transactions or query live blockchain state. A future deployment that adds an RPC provider, wallet, analytics, authentication, or persistence will change the data flows and must update this notice before release.

## Retention and rights requests

The application currently stores no user-submitted form records. Hosting and infrastructure logs may have separate retention. For a hosted deployment, contact its operator for privacy requests; no operator contact is configured in this repository.

## Changes

Update this notice when the code or deployment begins collecting, storing, sharing, or using personal data. This document is a technical project notice, not legal advice or a substitute for a jurisdiction-specific privacy review.
