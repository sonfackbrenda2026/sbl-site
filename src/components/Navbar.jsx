export default function Navbar() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, background: '#fff', boxShadow: '0 2px 10px rgba(0,0,0,0.12)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', color: '#000' }}>
          <img src="/logo.png" alt="SBL" style={{ width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', border: '1px solid #C08A3E', background: '#111' }} />
          <div style={{ lineHeight: 1 }}>
            <p style={{ margin: 0, fontWeight: 800, fontSize: 19, letterSpacing: 3 }}>SBL</p>
            <p style={{ margin: 0, fontSize: 9, letterSpacing: 3, color: '#C08A3E', fontWeight: 700 }}>DE LUXE</p>
          </div>
        </a>

        <a href="https://wa.me/237673398425?text=Bonjour%20SBL%20DE%20LUXE" target="_blank" style={{ background: '#25D366', color: '#fff', padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 700, textDecoration: 'none', whiteSpace: 'nowrap' }}>
          WhatsApp
        </a>
      </div>

      <nav style={{ display: 'flex', justifyContent: 'center', gap: 18, padding: '0 0 10px', fontSize: 13, fontWeight: 600, borderTop: '1px solid #eee' }}>
        <a href="#accueil" style={{ color: '#000', textDecoration: 'none' }}>Accueil</a>
        <a href="#creations" style={{ color: '#000', textDecoration: 'none' }}>Creations</a>
        <a href="#apropos" style={{ color: '#000', textDecoration: 'none' }}>A propos</a>
        <a href="#contact" style={{ color: '#000', textDecoration: 'none' }}>Contact</a>
      </nav>
    </header>
  );
}
