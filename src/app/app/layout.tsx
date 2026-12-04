import Link from "next/link";
import { Activity, Boxes, LayoutDashboard, LockKeyhole, ReceiptText, Settings, ShieldCheck, Users } from "lucide-react";

const items = [
  ["/app","Overview",LayoutDashboard],
  ["/app/purchases","Purchases",ReceiptText],
  ["/app/suppliers","Suppliers",Users],
  ["/app/policies","Policies",ShieldCheck],
  ["/app/agent","Agent",Boxes],
  ["/app/permissions","Permissions",LockKeyhole],
  ["/app/activity","Activity",Activity],
  ["/app/settings","Settings",Settings],
] as const;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Link href="/app" className="side-brand"><span className="brand-dot" /><span>MANDATE</span></Link>
        <nav className="side-nav">{items.map(([href,label,Icon]) => <Link className="side-link" href={href} key={href}><Icon size={17}/><span>{label}</span></Link>)}</nav>
      </aside>
      <main className="app-main">
        <header className="app-topbar"><span className="workspace-name">Mandate workspace</span><div className="workspace-notice">Data store not connected</div></header>
        {children}
        <nav className="mobile-menu" aria-label="Workspace navigation">{items.slice(0,5).map(([href,label,Icon]) => <Link href={href} key={href} aria-label={label}><Icon size={19}/></Link>)}</nav>
      </main>
    </div>
  );
}
