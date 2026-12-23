
import PhotoSBL from "./PhotoSBL";

const modeles = [
  { id: 1, nom: "Robe Dorée", prix: "25 000 FCFA", photo: "/images/robe-doree.jpg" },
  { id: 2, nom: "Robe Rouge", prix: "20 000 FCFA", photo: "/images/robe-rouge.jpg" },
  { id: 3, nom: "Ensemble Chic", prix: "30 000 FCFA", photo: "/images/ensemble.jpg" },
  { id: 4, nom: "Robe Mariage", prix: "Sur devis", photo: "/images/mariage.jpg" },
];

export default function Galerie() {
  return (
    <section id="creations" style={{ background: "#FFF8F0", padding: "30px 16px" }}>
      <h2 style={{ textAlign: "center", fontSize: "24px", fontWeight: "900", margin: "0 0 6px" }}>
        Nos Créations ✨
      </h2>
      <p style={{ textAlign: "center", color: "#888", fontSize: "13px", margin: "0 0 20px" }}>
        Clique sur une robe pour commander
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        {modeles.map((m) => (
          <div
            key={m.id}
            style={{ background: "white", borderRadius: "18px", overflow: "hidden", boxShadow: "0 4px 15px rgba(0,0,0,0.08)" }}
          >
            <PhotoSBL src={m.photo} ratio="3 / 4" radius="0px" />
            <div style={{ padding: "12px", textAlign: "center" }}>
              <div style={{ fontWeight: "800", fontSize: "14px" }}>{m.nom}</div>
              <div style={{ color: "#C08A3E", fontWeight: "800", fontSize: "13px", margin: "4px 0 10px" }}>{m.prix}</div>
              <a
                href={`https://wa.me/237673398425?text=Bonjour, je veux commander : ${m.nom} - ${m.prix}`}
                target="_blank"
                rel="noreferrer"
                style={{ display: "block", background: "#25D366", color: "white", padding: "10px", borderRadius: "20px", fontWeight: "800", fontSize: "13px", textDecoration: "none" }}
              >
                Commander →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
