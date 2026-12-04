import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="app-content">
      <div className="page-head"><div><h1>Purchasing overview</h1><p>Workspace data and purchasing activity.</p></div></div>
      <div className="dashboard-grid">
        <div className="dash-card"><div className="dash-card-label">Purchases</div><div className="dash-card-value">Unavailable</div><div className="dash-card-sub">Purchase storage is not configured</div></div>
        <div className="dash-card"><div className="dash-card-label">Policies</div><div className="dash-card-value">Unavailable</div><div className="dash-card-sub">Policy storage is not configured</div></div>
        <div className="dash-card"><div className="dash-card-label">Permission status</div><div className="dash-card-value">Unverified</div><div className="dash-card-sub">Live session verification is not configured</div></div>
      </div>
      <div className="panel" style={{padding:24}}>
        <h2 style={{margin:"0 0 8px",fontSize:17}}>Workspace not connected</h2>
        <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>No purchase, supplier, or policy records are available. This workspace has no configured sign-in or persistent data store.</p>
        <Link href="/security" className="public-back-link">Review the security model <ArrowRight size={15}/></Link>
      </div>
    </div>
  );
}
