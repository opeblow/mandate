export default function NewPolicy() {
  return <div className="app-content">
    <div className="page-head"><div><h1>Create purchasing policy</h1><p>Policies define what a purchasing agent may request.</p></div></div>
    <div className="panel" style={{padding:24,maxWidth:760}}>
      <h2 style={{margin:"0 0 8px",fontSize:17}}>Policy management unavailable</h2>
      <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>This workspace has no configured data store. No policy can be saved or applied to purchase decisions.</p>
    </div>
  </div>;
}
