export default function NewPurchase() {
  return <div className="app-content">
    <div className="page-head"><div><h1>New purchase request</h1><p>Purchase requests require trusted policy and supplier records.</p></div></div>
    <div className="panel" style={{padding:24,maxWidth:760}}>
      <h2 style={{margin:"0 0 8px",fontSize:17}}>Request creation unavailable</h2>
      <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>This workspace has no configured data store or authoritative policy source. No request can be created or evaluated.</p>
    </div>
  </div>;
}
