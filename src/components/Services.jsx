export default function Services() {
  const services = [
    { titre: "👗 Confection", desc: "Création de vêtements de qualité, cousus avec soin." },
    { titre: "🤵 Création de costumes", desc: "Costumes élégants, sur-mesure pour hommes." },
    { titre: "🚚 Livraison", desc: "Livraison rapide partout à Nkongsamba et au Cameroun." },
    { titre: "✨ Location de vêtements", desc: "Loue une tenue chic pour ton événement." },
    { titre: "👧 Mode enfants", desc: "Petites tenues stylées pour les enfants." },
    { titre: "👩 Mode féminine", desc: "Robes, ensembles et tenues pour femmes." },
    { titre: "👨 Mode masculine", desc: "Tenues modernes et classiques pour hommes." },
    { titre: "💫 Relooking de vêtements", desc: "On transforme tes anciens vêtements en pièces neuves." },
    { titre: "🪡 Réparations générales", desc: "On répare tout : fermeture, déchirure, bouton..." },
    { titre: "📐 Retouches", desc: "On ajuste ta tenue pour qu'elle te va parfaitement." },
    { titre: "👰 Robes de mariées", desc: "Robes de mariées élégantes pour ton grand jour." },
    { titre: "💍 Robe de mariée sur mesure", desc: "Ta robe de rêve, créée uniquement pour toi." },
    { titre: "💄 Services de maquillage", desc: "Maquillage pro pour mariages et événements." },
    { titre: "🌃 Vêtements de soirée", desc: "Tenues chics pour soirées et galas." },
    { titre: "✂️ Vêtements sur mesure", desc: "Tout est fait à tes mesures, exactement comme tu veux." },
  ];

  return (
    <section>
      <h2>Nos Services</h2>
      <div className="grid">
        {services.map((s) => (
          <div className="card" key={s.titre}>
            <h3>{s.titre}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "50px" }}>Comment commander ?</h2>
      <div className="grid">
        <div className="card"><h3>1. Choisis</h3><p>Choisis ton service ou ta robe.</p></div>
        <div className="card"><h3>2. WhatsApp</h3><p>Envoie-nous un message avec tes mesures.</p></div>
        <div className="card"><h3>3. Reçois</h3><p>On confirme et tu reçois ta tenue.</p></div>
      </div>
    </section>
  );
}
