export default function NewSupplier() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Add supplier</h1><p>Supplier records are used to verify purchase recipients.</p></div></div>
    <div className="panel" style={{padding:24,maxWidth:720}}>
      <h2 style={{margin:"0 0 8px",fontSize:17}}>Supplier management unavailable</h2>
      <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>This workspace has no configured data store. No supplier information can be saved.</p>
    </div>
  </div>;
}
