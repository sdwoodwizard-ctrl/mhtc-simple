export const metadata = {
  title: "MHTC — Men's Health",
  description: "Simple starter without external assets."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='8' fill='%230A2540'/%3E%3Ctext x='50%25' y='54%25' text-anchor='middle' font-size='36' fill='white' font-family='Arial'%3EM%3C/text%3E%3C/svg%3E"} />
      </head>
      <body style={{margin:0,fontFamily:'Inter, system-ui, Arial'}}>
        <header style={{borderBottom:'1px solid #eee', padding:'12px 16px', position:'sticky', top:0, background:'#fff'}}>
          <nav style={{display:'flex', gap:12}}>
            <a href="/" style={{textDecoration:'none', color:'#0A2540', fontWeight:600}}>MHTC</a>
            <a href="/" style={{textDecoration:'none'}}>Home</a>
            <a href="/about" style={{textDecoration:'none'}}>About</a>
            <a href="/consult" style={{textDecoration:'none'}}>Consult</a>
            <a href="/patient" style={{textDecoration:'none'}}>Patient</a>
            <a href="/legal/privacy" style={{textDecoration:'none'}}>Privacy</a>
            <a href="/legal/terms" style={{textDecoration:'none'}}>Terms</a>
          </nav>
        </header>
        <main style={{minHeight:'70vh'}}>{children}</main>
        <footer style={{borderTop:'1px solid #eee', padding:'16px'}}>
          <div style={{fontSize:12, color:'#666'}}>© {new Date().getFullYear()} MHTC LLC • This site is for informational purposes only.</div>
        </footer>
      </body>
    </html>
  );
}
