export default function PurchasesPage() {
  return <div className="app-content"><div className="page-head"><div><h1>Purchases</h1><p>Purchase records and evaluation results.</p></div></div>
  <div className="panel" style={{padding:24}}><h2 style={{margin:"0 0 8px",fontSize:17}}>No purchase records available</h2><p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>Purchases are not persisted in this workspace. The evaluation endpoint is unavailable until trusted policy and authorization sources are configured.</p></div></div>
}
