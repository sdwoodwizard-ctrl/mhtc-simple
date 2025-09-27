export const dynamic = 'force-static';

export default function ConsultPage() {
  return (
    <section style={{maxWidth:720, margin:'0 auto', padding:'40px 16px'}}>
      <h1>Consult</h1>
      <p>Set your consult URL in your hosting env variable <code>NEXT_PUBLIC_CONSULT_URL</code> (optional).</p>
      <a href="#" style={{display:'inline-block', marginTop:16, background:'#0A2540', color:'#fff', padding:'10px 16px', borderRadius:999, textDecoration:'none'}}>Open scheduling</a>
    </section>
  );
}
