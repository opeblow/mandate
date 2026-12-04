export default function SettingsPage() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Business settings</h1><p>Workspace and account configuration.</p></div></div>
    <div className="panel" style={{padding:24,maxWidth:760}}>
      <h2 style={{margin:"0 0 8px",fontSize:17}}>Workspace settings unavailable</h2>
      <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>There is no configured account or persistent settings store. No workspace settings are available to view or change.</p>
    </div>
  </div>;
}
