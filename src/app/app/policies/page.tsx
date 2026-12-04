export default function PoliciesPage() {
 return <div className="app-content">
   <div className="page-head"><div><h1>Purchasing policies</h1><p>Policy rules and approval requirements.</p></div></div>
   <div className="panel" style={{padding:24}}>
     <h2 style={{margin:"0 0 8px",fontSize:17}}>No policies configured</h2>
     <p style={{margin:0,color:"#667067",fontSize:14,lineHeight:1.6}}>Policy records are not persisted in this workspace. Purchase evaluation remains unavailable until trusted policy storage is configured.</p>
   </div>
 </div>;
}
