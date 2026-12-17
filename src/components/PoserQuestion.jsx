import { useState } from 'react';

export default function PoserQuestion() {
  const [sujet, setSujet] = useState('');
  const [question, setQuestion] = useState('');

  const sujets = [
    'Question sur un modèle',
    'Question sur un tissu',
    'Question sur les mesures',
    'Question sur la livraison',
    'Autre question',
  ];

  const envoyer = () => {
    const message = `Bonjour Brenda ✨, j'ai une question pour SBL DE LUXE.\n\nSujet : ${sujet || 'Question'}\nMa question : ${question || 'Je veux juste poser une question'}\n\nMerci !`;
    window.open(`https://wa.me/237673398425?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="question" className="py-16 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">✦ Sans engagement ✦</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Poser une question</h2>
        <p className="text-gray-500 mt-2">Tu n'es pas obligée de commander. Pose juste ta question, Brenda te répond tranquillement.</p>
      </div>

      <div className="bg-[#FFF8F0] p-6 rounded-[24px] shadow-sm border">
        <label className="font-bold text-sm">C'est à propos de quoi ?</label>
        <div className="flex gap-2 flex-wrap mt-2">
          {sujets.map(s => (
            <button
              key={s}
              onClick={() => setSujet(s)}
              className={`px-4 py-2 rounded-full text-sm font-bold border transition ${sujet === s ? 'bg-black text-white' : 'bg-white'}`}
            >
              {s}
            </button>
          ))}
        </div>

        <label className="font-bold text-sm block mt-6">Ta question :</label>
        <textarea
          value={question}
          onChange={e => setQuestion(e.target.value)}
          placeholder="Ex: Bonjour, est-ce que tu peux faire ce modèle en wax ?..."
          rows={4}
          className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-4 rounded-2xl mt-2 bg-white"
        />

        <button
          onClick={envoyer}
          className="w-full bg-black text-white py-4 rounded-full font-bold mt-4"
        >
          Envoyer ma question sur WhatsApp →
        </button>

        <p className="text-center text-xs text-gray-400 mt-3">Réponse quand Brenda est disponible • Basée à Nkongsamba</p>
      </div>
    </section>
  );
}
