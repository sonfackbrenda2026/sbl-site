export default function Creations() {
  const robes = [
    { nom: "Robe Princesse Dorée", prix: "45 000 FCFA" },
    { nom: "Robe Soirée Noire", prix: "50 000 FCFA" },
    { nom: "Robe Cocktail Chic", prix: "38 000 FCFA" },
  ];

  return (
    <section>
      <h2>Nos Créations</h2>
      <div className="grid">
        {robes.map((robe) => (
          <div className="card" key={robe.nom}>
            <img
              src="https://placehold.co/400x500/1a1a1a/D4AF37?text=SBL"
              alt={robe.nom}
            />
            <h3>{robe.nom}</h3>
            <p>{robe.prix}</p>
            <a className="btn-gold" href="https://wa.me/237673398425">
              Commander
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
