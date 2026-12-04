export default function SuppliersPage() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Suppliers</h1><p>Approved purchase recipients.</p></div></div>
    <div className="panel" style={{padding:24}}><h2 style={{margin:"0 0 8px",fontSize:17}}>No supplier records available</h2><p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>Supplier records are not persisted in this workspace. Supplier management is unavailable until storage is configured.</p></div>
  </div>;
}
