import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

const workflow = [
  ["01", "Write the rules", "Set purchase caps, categories, budgets, and approval thresholds."],
  ["02", "Approve suppliers", "Keep a clear, owner-managed record of intended recipients."],
  ["03", "Grant limited access", "Design sessions to be narrow, time-bound, and revocable."],
  ["04", "Review every request", "Check the purchase against policy before any execution."],
  ["05", "Stop or escalate", "Send exceptions to a person instead of silently exceeding policy."],
  ["06", "Keep the evidence", "Make decisions understandable and easy to review later."],
];

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav" aria-label="Main navigation">
        <Link href="/" className="brand"><span className="brand-dot" />MANDATE</Link>
        <div className="nav-links">
          <Link href="/product">Product</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/security">Security</Link>
          <Link href="/developers">Developers</Link>
        </div>
        <div className="nav-actions">
          <Link className="btn btn-primary" href="/app">Open workspace <ArrowRight size={15} /></Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><ShieldCheck size={14} /> Purchasing control for autonomous agents</div>
          <h1>Give your agent a budget. Not the keys.</h1>
          <p className="hero-copy">
            Mandate explores how teams can delegate routine purchasing with clear policies,
            accountable review, and tightly bounded authority.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/app">Open workspace <ArrowRight size={16} /></Link>
            <Link className="btn" href="/security">Read the security model</Link>
          </div>
          <div className="hero-promises" aria-label="Product principles">
            <span><Check size={14} /> Owner-defined rules</span>
            <span><Check size={14} /> Human approval paths</span>
            <span><Check size={14} /> No connected data or payment system</span>
          </div>
        </div>

        <div className="hero-preview">
          <div className="product-window">
            <div className="window-bar" aria-hidden="true">
              <span className="window-dot" /><span className="window-dot" /><span className="window-dot" />
              <span className="window-title">mandate / workspace status</span>
            </div>
            <div className="mock-main">
              <div className="mock-top">
                <div><span className="preview-kicker">WORKSPACE STATUS</span><strong>No data connected</strong></div>
                <span className="status neutral">Not configured</span>
              </div>
              <div className="mock-table" aria-label="Workspace configuration status">
                <div className="mock-row"><strong>Policy source</strong><span className="status neutral">Unavailable</span></div>
                <div className="mock-row"><strong>Supplier records</strong><span className="status neutral">Unavailable</span></div>
                <div className="mock-row"><strong>Payment execution</strong><span className="status neutral">Disabled</span></div>
              </div>
              <div className="preview-foot"><ShieldCheck size={14} /> No workspace records or payment service are connected</div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Design principles">
        <span>Built around the decisions that matter</span>
        <strong>Policy first</strong><strong>Owner controlled</strong><strong>Human readable</strong><strong>Fail closed</strong>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="section-intro">
            <div><div className="eyebrow">The problem</div><h2>Autonomy should not mean handing over the company card.</h2></div>
            <p className="section-copy">Small teams need purchasing to move faster without making control, visibility, and accountability disappear.</p>
          </div>
          <div className="problem-grid">
            {[["01", "The approval bottleneck", "Routine requests pull owners away from the work only they can do."], ["02", "All-or-nothing access", "A shared credential or unrestricted wallet grants far more authority than a purchase needs."], ["03", "Rules live in people's heads", "Limits, supplier changes, and exceptions become hard to apply consistently."], ["04", "Decisions are hard to explain", "Without evidence, a team cannot easily say why a request passed or stopped."]].map(([num, title, text]) => (
              <article className="problem-card" key={title}><span className="step-num">{num}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section workflow-section">
        <div className="section-inner">
          <div className="eyebrow">A deliberate workflow</div>
          <h2>Make every boundary visible.</h2>
          <p className="section-copy">A useful purchase flow is not just “approved” or “denied.” It shows the rules, the evidence, and where a person remains in control.</p>
          <div className="solution-grid">
            {workflow.map(([num, title, text]) => (
              <article className="step" key={num}><span className="step-num">{num}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section showcase-section">
        <div className="section-inner">
          <div className="eyebrow">Control boundaries</div>
          <h2>Make authority explicit at every step.</h2>
          <p className="section-copy">A production system needs trusted records, independent authorization, and verifiable execution. Mandate does not currently connect those services.</p>
          <div className="showcase-grid">
            <div className="showcase"><div className="showcase-card">
              <span className="preview-kicker">POLICY</span><strong className="showcase-title">Rules need a trusted source</strong>
              <div className="showcase-checks">{["Owner-defined limits", "Verified supplier records", "Human review for exceptions"].map(item => <div key={item}><Check size={15} />{item}</div>)}</div>
              <span className="showcase-status">Not configured in this repository</span>
            </div></div>
            <div className="showcase"><div className="showcase-card permission-preview">
              <span className="preview-kicker">EXECUTION</span><strong className="showcase-title">Authorization is a separate boundary</strong>
              <div className="limit-row"><span>Session verification</span><strong className="unknown-state">Unavailable</strong></div>
              <div className="limit-row"><span>Payment execution</span><strong>Disabled</strong></div>
              <div className="limit-row"><span>Persistent records</span><strong>Not configured</strong></div>
              <span className="showcase-status">No live actions are available</span>
            </div></div>
          </div>
        </div>
      </section>

      <section className="section security-band">
        <div className="section-inner">
          <div className="eyebrow">Security is the product</div>
          <h2>Authority without pretending that one check is enough.</h2>
          <p className="section-copy">A future production system must verify policy against trusted server-side records and enforce wallet limits onchain. This repository is a UI and policy-engine prototype: it has no login, persistence, live session verification, or payment execution.</p>
          <div className="security-grid">
            <article className="security-item"><ShieldCheck size={19} /><h3>Separate controls</h3><p>Supplier, invoice, and category rules are application policy; wallet permissions are a distinct onchain boundary.</p></article>
            <article className="security-item"><ShieldCheck size={19} /><h3>Fail closed</h3><p>The public evaluation endpoint returns unavailable until trusted ownership and policy sources exist.</p></article>
            <article className="security-item"><ShieldCheck size={19} /><h3>Human in the loop</h3><p>Policies should route unusual or high-impact requests to an accountable person.</p></article>
          </div>
          <Link className="security-link" href="/security">Explore the security model <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="cta">
        <div className="eyebrow">Workspace</div>
        <h2>Good delegation starts with clear boundaries.</h2>
        <p>The workspace is available to inspect. Authentication, persistent storage, session verification, and payment execution are not configured.</p>
        <Link className="btn btn-primary" href="/app">Open workspace <ArrowRight size={16} /></Link>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand"><Link href="/" className="brand"><span className="brand-dot" />MANDATE</Link><p>Purchasing control for autonomous agents.</p><span className="footer-note">Open-source prototype · payment execution unavailable</span></div>
            <div className="footer-col"><strong>Product</strong><Link href="/product">Overview</Link><Link href="/how-it-works">How it works</Link><Link href="/developers">Developers</Link></div>
            <div className="footer-col"><strong>Trust</strong><Link href="/security">Security</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
            <div className="footer-col"><strong>Community</strong><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
          </div>
          <div className="footer-bottom"><span>© Mandate contributors</span><span>No purchase or supplier records are included.</span></div>
        </div>
      </footer>
    </main>
  );
}
