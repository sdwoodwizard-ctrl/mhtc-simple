export default function HomePage() {
  return (
    <section style={{maxWidth:960, margin:'0 auto', padding:'40px 16px'}}>
      <h1 style={{fontSize:36, margin:0}}>Outlive your limits.</h1>
      <p style={{color:'#444', fontSize:18, marginTop:12}}>Lab-guided TRT and longevity care. This simplified starter avoids external images and CSS so your preview won't break.</p>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:12, marginTop:20}}>
        <div style={{border:'1px solid #eee', borderRadius:12, padding:16}}>Labs that matter</div>
        <div style={{border:'1px solid #eee', borderRadius:12, padding:16}}>Clinical protocols</div>
        <div style={{border:'1px solid #eee', borderRadius:12, padding:16}}>Concierge follow‑up</div>
      </div>
      <div style={{marginTop:24, display:'flex', gap:10}}>
        <a href="/consult" style={{background:'#0A2540', color:'#fff', padding:'10px 16px', borderRadius:999, textDecoration:'none'}}>Book consult</a>
        <a href="/patient" style={{border:'1px solid #0A2540', color:'#0A2540', padding:'10px 16px', borderRadius:999, textDecoration:'none'}}>Patient portal</a>
      </div>
    </section>
  );
}
