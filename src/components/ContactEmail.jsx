import { useState } from 'react';

export default function ContactEmail() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [sujet, setSujet] = useState('Question sur une création');
  const [message, setMessage] = useState('');

  // MET L'EMAIL DE BRENDA ICI
  const EMAIL_BRENDA = 'sonfackbrendalyncie@gmail.com';
  const EMAIL_COPIE = 'sonfackbrenda@outlook.fr';

  const envoyerEmail = (e) => {
    e.preventDefault();
    if (!nom || !email || !message) return alert('Remplis ton nom, ton email et ton message stp');

    const objet = `[SBL DE LUXE] ${sujet} - de ${nom}`;
    const corps = `Bonjour Brenda,\n\n${message}\n\n---\nNom : ${nom}\nEmail pour me répondre : ${email}\nVille : Nkongsamba / autre\nEnvoyé depuis le site SBL DE LUXE`;

    window.location.href = `mailto:${EMAIL_BRENDA}?cc=${EMAIL_COPIE}&subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`;
  };

  return (
    <section id="email" className="py-16 px-4 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">✦ Pas de WhatsApp ? ✦</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Écris-nous par Email</h2>
        <p className="text-gray-500 mt-2">Brenda te répondra par email, tranquillement.</p>
      </div>

      <form onSubmit={envoyerEmail} className="bg-white p-6 rounded-[24px] shadow-lg border space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-sm">Ton prénom *</label>
            <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Ex: Marie" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-1" />
          </div>
          <div>
            <label className="font-bold text-sm">Ton email *</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Ex: marie@gmail.com" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-1" />
          </div>
        </div>

        <div>
          <label className="font-bold text-sm">Sujet</label>
          <select value={sujet} onChange={e => setSujet(e.target.value)} className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-1 bg-white font-bold">
            <option>Question sur une création</option>
            <option>Question sur les mesures</option>
            <option>Question sur la livraison</option>
            <option>Question sur un tissu</option>
            <option>Autre</option>
          </select>
        </div>

        <div>
          <label className="font-bold text-sm">Ton message *</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} rows={5} placeholder="Bonjour Brenda, j'aimerais savoir..." className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-4 rounded-2xl mt-1" />
        </div>

        <button type="submit" className="w-full bg-[#C08A3E] text-white py-4 rounded-full font-bold text-lg">
          Envoyer par Email →
        </button>

        <p className="text-center text-xs text-gray-400">Ton email ne sera pas affiché sur le site. Juste pour que Brenda puisse te répondre.</p>
      </form>
    </section>
  );
}
