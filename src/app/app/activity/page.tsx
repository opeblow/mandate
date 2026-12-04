export default function ActivityPage() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Activity</h1><p>Workspace events and audit history.</p></div></div>
    <div className="panel" style={{padding:24}}>
      <h2 style={{margin:"0 0 8px",fontSize:17}}>No activity available</h2>
      <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>An append-only activity log is not configured. No events are being recorded.</p>
    </div>
  </div>;
}
