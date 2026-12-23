import { useState } from "react";

// ===== PHOTO PROPRE - PLUS JAMAIS EN GRAND =====
function PhotoSBL({ src, ratio = "3 / 4" }) {
  return (
    <div style={{ width: "100%", aspectRatio: ratio, overflow: "hidden", borderRadius: "16px", background: "#111" }}>
      <img src={src} alt="SBL de Luxe" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
    </div>
  );
}

export default function App() {
  const [photoModele, setPhotoModele] = useState(null);
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");

  const envoyerWhatsApp = () => {
    if (!nom) { alert("Mets le nom de la robe stp"); return; }
    const msg = `Bonjour Brenda, je veux commander : ${nom} - Prix : ${prix} FCFA. ${photoModele ? "J'ai une photo de modèle." : ""}`;
    window.open(`https://wa.me/237673398425?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "white", maxWidth: "100vw", overflowX: "hidden" }}>

      {/* ===== MENU ===== */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: "white", position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid #EEE" }}>
        <b style={{ fontSize: "18px" }}>SBL <span style={{ color: "#C08A3E" }}>de Luxe</span></b>
        <a href="https://wa.me/237673398425" target="_blank" rel="noreferrer" style={{ background: "#25D366", color: "white", padding: "8px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: "800", textDecoration: "none" }}>WhatsApp</a>
      </header>

      {/* ===== HERO - PHOTO PETITE ET PROPRE ===== */}
      <section style={{ background: "black", color: "white", padding: "24px 16px 30px", textAlign: "center" }}>
        <p style={{ color: "#C08A3E", fontSize: "11px", letterSpacing: "3px", fontWeight: "800", margin: 0 }}>✦ SANS STRESS ✦</p>
        <h1 style={{ fontSize: "28px", lineHeight: "1.2", margin: "10px 0 6px" }}>L'élégance <span style={{ color: "#C08A3E" }}>au bout des doigts</span></h1>
        <p style={{ color: "#BBB", fontSize: "13px", margin: "0 0 18px" }}>Robes, ensembles, sur-mesure. Fait main à Douala.</p>

        {/* ICI LA PHOTO NE FAIT PLUS QUE 380px DE LARGE, JAMAIS PLEIN ECRAN */}
        <div style={{ maxWidth: "340px", margin: "0 auto" }}>
          <PhotoSBL src="/images/robe-doree.jpg" ratio="4 / 5" />
        </div>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "20px" }}>
          <a href="#envoyer-modele" style={{ background: "#C08A3E", color: "white", padding: "13px 18px", borderRadius: "30px", fontWeight: "800", textDecoration: "none", fontSize: "13px" }}>📸 Envoyer mon modèle</a>
          <a href="#creations" style={{ background: "white", color: "black", padding: "13px 18px", borderRadius: "30px", fontWeight: "800", textDecoration: "none", fontSize: "13px" }}>Voir modèles</a>
        </div>
      </section>

      {/* ===== CREATIONS - PHOTOS PETITES EN GRILLE ===== */}
      <section id="creations" style={{ padding: "24px 14px", background: "#FFF8F0" }}>
        <h2 style={{ textAlign: "center", fontSize: "22px", margin: "0 0 16px" }}>Nos Créations ✨</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div style={{ background: "white", borderRadius: "16px", padding: "8px" }}>
            <PhotoSBL src="/images/robe-doree.jpg" ratio="3 / 4" />
            <p style={{ textAlign: "center", fontWeight: "800", fontSize: "13px", margin: "8px 0 2px" }}>Robe Rose</p>
            <p style={{ textAlign: "center", color: "#C08A3E", fontWeight: "800", fontSize: "12px", margin: "0 0 8px" }}>25 000 FCFA</p>
          </div>
          <div style={{ background: "white", borderRadius: "16px", padding: "8px" }}>
            <PhotoSBL src="/images/robe-rouge.jpg" ratio="3 / 4" />
            <p style={{ textAlign: "center", fontWeight: "800", fontSize: "13px", margin: "8px 0 2px" }}>Robe Rouge</p>
            <p style={{ textAlign: "center", color: "#C08A3E", fontWeight: "800", fontSize: "12px", margin: "0 0 8px" }}>20 000 FCFA</p>
          </div>
        </div>
      </section>

      {/* ===== ENVOYER MODELE - CA C'EST LE BLOC QUI NE DONNAIT PAS ===== */}
      <section id="envoyer-modele" style={{ padding: "24px 16px", background: "white" }}>
        <h2 style={{ textAlign: "center", fontSize: "22px", margin: "0 0 6px" }}>Envoyer mon modèle 📸</h2>
        <p style={{ textAlign: "center", color: "#888", fontSize: "13px", margin: "0 0 16px" }}>Envoie ta photo, Brenda te donne le prix</p>

        <div style={{ maxWidth: "400px", margin: "0 auto", background: "#FFF8F0", padding: "16px", borderRadius: "18px" }}>
          <label style={{ fontSize: "13px", fontWeight: "700" }}>Nom de la robe :</label>
          <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ex : Robe Wax" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #DDD", margin: "6px 0 12px", boxSizing: "border-box" }} />

          <label style={{ fontSize: "13px", fontWeight: "700" }}>Ton prix / budget :</label>
          <input value={prix} onChange={(e) => setPrix(e.target.value)} placeholder="Ex : 25000" type="number" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #DDD", margin: "6px 0 12px", boxSizing: "border-box" }} />

          <label style={{ fontSize: "13px", fontWeight: "700" }}>Ta photo de modèle :</label>
          <input type="file" accept="image/*" onChange={(e) => setPhotoModele(e.target.files[0])} style={{ width: "100%", margin: "8px 0", fontSize: "13px" }} />
          {photoModele && <p style={{ fontSize: "12px", color: "green" }}>✅ Photo choisie : {photoModele.name}</p>}

          <button onClick={envoyerWhatsApp} style={{ width: "100%", background: "#C08A3E", color: "white", border: "none", padding: "14px", borderRadius: "12px", fontWeight: "800", fontSize: "15px", marginTop: "10px" }}>
            PUBLIER / ENVOYER SUR WHATSAPP →
          </button>
          <p style={{ fontSize: "11px", color: "#999", textAlign: "center", marginTop: "8px" }}>La photo s'enverra via WhatsApp, tu choisis la photo dans WhatsApp après avoir cliqué.</p>
        </div>
      </section>

      <footer style={{ background: "black", color: "white", textAlign: "center", padding: "20px", fontSize: "12px" }}>
        SBL de Luxe - Douala 🇨🇲 <br /> ✦ Livraison partout ✦
      </footer>
    </div>
  );
}
