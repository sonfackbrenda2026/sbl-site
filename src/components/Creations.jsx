import { useState } from "react";

const files = import.meta.glob('../../content/creations/*.json', { eager: true });

const creations = Object.values(files).map((mod) => mod.default || mod);

export default function Creations() {
  const [filter, setFilter] = useState("Tous");

  const categories = ["Tous", "Robe", "Pagne", "Homme", "Enfant", "Mariage", "Soirée"];

  const filtered = filter === "Tous"
    ? creations
    : creations.filter((c) => c.category === filter);

  return (
    <section>
      <h2>Nos Créations</h2>
      <p style={{ textAlign: "center", marginBottom: "20px" }}>
        Découvrez les dernières créations de SBL
      </p>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap", marginBottom: "25px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={filter === cat ? "btn-gold" : "btn-outline"}
            style={{ padding: "8px 16px", borderRadius: "20px", cursor: "pointer" }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.length === 0 ? (
          <p style={{ textAlign: "center" }}>Aucune création pour le moment. Revenez bientôt !</p>
        ) : (
          filtered.map((c, i) => (
            <div key={i} className="card">
              <img
                src={c.image}
                alt={c.title}
                style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "10px" }}
              />
              <h3 style={{ marginTop: "10px" }}>{c.title}</h3>
              <p>{c.category}</p>
              <p style={{ fontWeight: "bold", color: "#C9A227" }}>{c.price} FCFA</p>
              <a
                className="btn-gold"
                href={`https://wa.me/237673398425?text=Bonjour SBL, je veux la ${c.title}`}
                style={{ display: "inline-block", marginTop: "10px" }}
              >
                Commander sur WhatsApp
              </a>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
