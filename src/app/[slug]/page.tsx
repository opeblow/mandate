import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

const pages: Record<string, { title: string; eyebrow: string; body: string; items: string[] }> = {
  product: {
    title: "Purchasing that keeps the owner in control.",
    eyebrow: "Product",
    body: "Mandate explores a safer way for small teams to delegate routine buying. Define policy, review supplier requests, and make exceptions visible before money moves.",
    items: ["Owner-defined purchase limits and categories", "An intended supplier registry", "A clear review and escalation path", "Decision evidence designed to be understandable"],
  },
  "how-it-works": {
    title: "From a written rule to a reviewable decision.",
    eyebrow: "How it works",
    body: "A production workflow should verify purchase facts against trusted records, evaluate policy, and require explicit authorization before any payment. Those services are not connected in this repository.",
    items: ["Define policy and approval thresholds", "Register and verify suppliers", "Check invoice, category, amount, and budget", "Request human review when policy requires it", "Verify wallet permissions separately", "Record execution only after chain confirmation"],
  },
  security: {
    title: "A boundary is only real when it is enforced.",
    eyebrow: "Security",
    body: "This repository is a prototype, not a production payment system. It currently has no authentication, persistent trusted policy records, server-side session lookup, or payment execution. The public evaluation API fails closed with HTTP 503.",
    items: ["Never enter a real secret or private key", "Do not use the interface to approve a real payment", "Client-provided facts are not authoritative", "Live Altana session status is unavailable until verified", "Report vulnerabilities privately through the repository owner"],
  },
  developers: {
    title: "A small, typed foundation for a larger system.",
    eyebrow: "Developers",
    body: "The prototype uses Next.js App Router, React, strict TypeScript, Zod, and a standalone deterministic policy function. Its adapter is intentionally not a substitute for authorization or chain verification.",
    items: ["Run the local app with npm run dev", "Run lint, typecheck, build, and browser checks before a change", "The evaluation endpoint is disabled until trusted server-side sources exist", "Keep secrets server-side and out of NEXT_PUBLIC variables"],
  },
  about: {
    title: "More useful delegation. Less blind trust.",
    eyebrow: "About Mandate",
    body: "Mandate is an open-source concept for controlled purchasing by autonomous agents. It asks a practical question: how can routine buying move faster without making authority invisible?",
    items: ["Designed around owner control", "Human review for exceptions", "Clear separation between app policy and wallet permissions", "No seeded purchase or supplier records"],
  },
  privacy: {
    title: "Privacy, without hand-waving.",
    eyebrow: "Privacy notice",
    body: "This prototype has no sign-in, user accounts, connected wallet, purchase database, or analytics code. Form interactions update only the current screen; do not enter real personal, supplier, invoice, or financial information. Your hosting provider may independently process standard request and security logs.",
    items: ["No wallet connection or private-key collection", "No form submission or application persistence in this prototype", "No analytics or advertising trackers included in the repository", "Review hosting-provider logs and retention before public deployment", "Update the privacy notice before collecting real data"],
  },
  terms: {
    title: "A prototype, not financial or legal advice.",
    eyebrow: "Terms",
    body: "Mandate is provided as an experimental software prototype. It is not a bank, custodian, payment service, or guarantee that a transaction will be blocked or completed. Do not rely on the interface or policy code for real funds.",
    items: ["Do not enter real financial or personal information", "No live wallet integration or payment execution is available", "You remain responsible for any deployment and security review", "No financial, legal, or tax advice is provided"],
  },
  contact: {
    title: "Build this carefully, together.",
    eyebrow: "Contact",
    body: "For product feedback, integration questions, or responsible vulnerability disclosure, contact the repository maintainers through the project's GitHub repository after its public URL is configured.",
    items: ["Product feedback and accessibility suggestions", "Integration questions and bug reports", "Private security disclosure before public issue filing"],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map(slug => ({ slug }));
}

export default async function PublicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = Object.hasOwn(pages, slug) ? pages[slug] : undefined;
  if (!page) notFound();

  return (
    <main className="shell public-page">
      <nav className="nav" aria-label="Main navigation">
        <Link href="/" className="brand"><span className="brand-dot" />MANDATE</Link>
        <div className="nav-links"><Link href="/product">Product</Link><Link href="/how-it-works">How it works</Link><Link href="/security">Security</Link><Link href="/developers">Developers</Link></div>
        <div className="nav-actions"><Link className="btn btn-primary" href="/app">Open workspace <ArrowRight size={15} /></Link></div>
      </nav>
      <section className="public-hero">
        <div className="eyebrow">{page.eyebrow}</div>
        <h1>{page.title}</h1>
        <p>{page.body}</p>
        <Link className="public-back-link" href="/">Back to Mandate <ArrowRight size={15} /></Link>
      </section>
      <section className="public-details">
        <div><span className="preview-kicker">THE IMPORTANT PART</span><h2>What this means in practice</h2></div>
        <div className="public-list">{page.items.map(item => <div className="public-list-item" key={item}><span><Check size={15} /></span>{item}</div>)}</div>
      </section>
      <footer className="public-footer"><span>Mandate · open-source prototype</span><div><Link href="/privacy">Privacy</Link><Link href="/security">Security</Link><Link href="/terms">Terms</Link></div></footer>
    </main>
  );
}
