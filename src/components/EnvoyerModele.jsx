import { useState } from "react";

export default function EnvoyerModele() {
  const [message, setMessage] = useState("");
  const [photo, setPhoto] = useState(null);
  const [apercu, setApercu] = useState(null);

  const choisirPhoto = (e) => {
    const fichier = e.target.files[0];
    if (!fichier) return;
    setPhoto(fichier);
    setApercu(URL.createObjectURL(fichier));
  };

  const envoyer = async () => {
    if (!message && !photo) {
      alert("Écris un message ou choisis un modèle d'abord");
      return;
    }

    const texte = `Bonjour Brenda, ${message || "je veux ce modèle"}`;

    // Sur téléphone : envoie la vraie photo + le message
    if (photo && navigator.canShare && navigator.canShare({ files: [photo] })) {
      try {
        await navigator.share({
          title: "SBL de Luxe",
          text: texte,
          files: [photo],
        });
        return;
      } catch (err) {
        // si le client annule, on ne fait rien
        return;
      }
    }

    // Sur ordinateur / si partage impossible : ouvre WhatsApp avec le message
    window.open(
      `https://wa.me/237673398425?text=${encodeURIComponent(texte)}`,
      "_blank"
    );
    if (photo) {
      alert("WhatsApp est ouvert, clique sur le trombone 📎 pour joindre ta photo choisie");
    }
  };

  return (
    <section id="envoyer-modele" style={{ padding: "28px 16px", background: "#FFF8F0" }}>
      <h2 style={{ textAlign: "center", fontSize: "22px", margin: "0 0 6px" }}>
        Envoyer un modèle 📸
      </h2>
      <p style={{ textAlign: "center", color: "#888", fontSize: "13px", margin: "0 0 18px" }}>
        Écris ton message, choisis ta photo, envoie à Brenda
      </p>

      <div style={{ maxWidth: "420px", margin: "0 auto", background: "white", padding: "16px", borderRadius: "18px", boxShadow: "0 4px 15px rgba(0,0,0,0.08)" }}>
       
        {/* 1. CASE ÉCRIRE UN MESSAGE */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Écrire un message à SBL..."
          rows={4}
          style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "1px solid #DDD", fontSize: "14px", boxSizing: "border-box", resize: "none", outline: "none" }}
        />

        {/* APERÇU DE LA PHOTO CHOISIE */}
        {apercu && (
          <img
            src={apercu}
            alt="Modèle choisi"
            style={{ width: "100%", height: "220px", objectFit: "cover", objectPosition: "top center", borderRadius: "12px", marginTop: "12px", display: "block" }}
          />
        )}

        {/* 2. BOUTON CHOISIR UN MODÈLE */}
        <label
          style={{ display: "block", textAlign: "center", background: "white", color: "black", border: "2px solid #C08A3E", padding: "13px", borderRadius: "12px", fontWeight: "800", fontSize: "14px", marginTop: "12px", cursor: "pointer" }}
        >
          {photo ? "✅ Modèle choisi - Changer" : "🖼️ Choisir un modèle"}
          <input type="file" accept="image/*" onChange={choisirPhoto} style={{ display: "none" }} />
        </label>

        {/* 3. BOUTON ENVOYER UN MODÈLE */}
        <button
          onClick={envoyer}
          style={{ width: "100%", background: "#25D366", color: "white", border: "none", padding: "14px", borderRadius: "12px", fontWeight: "800", fontSize: "15px", marginTop: "10px", cursor: "pointer" }}
        >
          Envoyer un modèle à Brenda →
        </button>

      </div>
    </section>
  );
}
