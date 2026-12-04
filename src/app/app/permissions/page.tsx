import { ShieldCheck } from "lucide-react";
export default function PermissionsPage() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Delegated permissions</h1><p>Session status and delegated wallet authority.</p></div></div>
    <div className="panel" style={{padding:24,maxWidth:800}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <ShieldCheck color="#806c3e"/>
        <div><strong>Session status unavailable</strong><p style={{margin:"5px 0 0",color:"#667067",fontSize:13}}>No live session lookup or revocation service is connected. Permission state cannot be verified or changed.</p></div>
      </div>
    </div>
  </div>;
}
