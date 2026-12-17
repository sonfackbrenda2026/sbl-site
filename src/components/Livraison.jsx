import { useState } from 'react';

export default function Livraison() {
  const [ville, setVille] = useState('');

  const villes = [
    'Nkongsamba',
    'Melong',
    'Loum',
    'Bafang',
    'Dschang',
    'Bafoussam',
    'Nkongsamba',
    'Yaoundé',
    'Autre ville...'
  ];

  return (
    <section id="livraison" className="py-16 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">✦ Livraison ✦</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Où es-tu située ?</h2>
        <p className="text-gray-500 mt-2">Brenda est basée à Nkongsamba. Choisis ta ville, on en discute sur WhatsApp.</p>
      </div>

      <div className="bg-[#FFF8F0] p-6 rounded-[24px] shadow-sm border">
        <label className="font-bold text-sm">Ta ville :</label>
        <select
          value={ville}
          onChange={e => setVille(e.target.value)}
          className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-4 rounded-2xl mt-2 bg-white font-bold"
        >
          <option value="">-- Choisis ta ville --</option>
          {villes.map(v => <option key={v} value={v}>{v}</option>)}
        </select>

        {ville && (
          <div className="mt-4 bg-white p-4 rounded-2xl text-center">
            <p className="font-bold">📍 {ville}</p>
            <p className="text-gray-500 text-sm mt-1">Livraison à discuter ensemble sur WhatsApp, selon ta ville.</p>
            <a
              href={`https://wa.me/237673398425?text=${encodeURIComponent(`Bonjour Brenda, je suis à ${ville}, je veux discuter d'une commande SBL DE LUXE`)}`}
              className="block bg-[#25D366] text-white py-3 rounded-full font-bold mt-3"
            >
              Discuter sur WhatsApp →
            </a>
          </div>
        )}

        <p className="text-center text-xs text-gray-400 mt-4">Nkongsamba • Retrait possible sur place</p>
      </div>
    </section>
  );
}
