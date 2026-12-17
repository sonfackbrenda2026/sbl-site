export default function GuideMesures() {
  const mesures = [
    { titre: '1. Poitrine', desc: 'Mètre ruban autour de la poitrine, sans serrer, bras le long du corps.' },
    { titre: '2. Taille', desc: 'Au niveau le plus fin du ventre, juste au-dessus du nombril.' },
    { titre: '3. Hanches', desc: 'Au niveau le plus large des fesses, pieds joints.' },
    { titre: '4. Longueur', desc: 'De l’épaule jusqu’à la longueur que tu veux pour ta robe.' },
  ];

  return (
    <section id="mesures" className="py-16 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">✦ Sans stress ✦</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Comment prendre tes mesures ?</h2>
        <p className="text-gray-500 mt-2">Tu peux le faire chez toi, avec un mètre ruban. Pas besoin d’être pro.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mesures.map(m => (
          <div key={m.titre} className="bg-white p-5 rounded-[20px] shadow-sm border">
            <h3 className="font-bold text-lg">{m.titre}</h3>
            <p className="text-gray-500 text-sm mt-1">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-black text-white text-center p-5 rounded-[20px] mt-6">
        <p className="font-bold">Astuce Brenda ✨</p>
        <p className="text-sm text-gray-300 mt-1">Pas de mètre ? Prends une ficelle, marque la mesure, puis mesure la ficelle avec une règle. Et envoie tes mesures sur WhatsApp.</p>
      </div>
    </section>
  );
}
