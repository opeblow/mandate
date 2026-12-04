import { Bot } from "lucide-react";

export default function AgentPage() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Purchasing agent</h1><p>Agent status and policy-evaluation availability.</p></div></div>
    <div className="panel" style={{padding:24,maxWidth:800}}>
      <h2 style={{display:"flex",gap:8,alignItems:"center",margin:"0 0 8px",fontSize:17}}><Bot size={18}/> No agent connected</h2>
      <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>There is no active agent or configured policy source. Purchase evaluation remains unavailable until trusted records and authorization are connected.</p>
    </div>
  </div>;
}
