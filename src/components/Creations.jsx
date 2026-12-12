import { useState, useEffect } from 'react';

const CODE_BRENDA = 'SBLDL'; // SBL DE LUXE

export default function Creations() {
  const [creations, setCreations] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [isOwner, setIsOwner] = useState(false);
  const [showLock, setShowLock] = useState(false);
  const [code, setCode] = useState('');
  const [filter, setFilter] = useState('Tout');

  useEffect(() => {
    if (localStorage.getItem('sbl_owner') === 'yes') setIsOwner(true);
    fetch('/api/list').then(r => r.json()).then(setCreations).catch(() => {});
  }, []);

  const unlock = () => {
    if (code.toUpperCase().trim() === CODE_BRENDA) {
      setIsOwner(true);
      localStorage.setItem('sbl_owner', 'yes');
      setShowLock(false);
      setCode('');
      alert('Bienvenue Brenda ✨');
    } else alert('Mauvais code');
  };

  // Quand elle choisit / prend une photo dans son téléphone
  const choisirPhoto = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  };

  const publier = async () => {
    if (!photo) return alert('Choisis une photo d’abord');
    try {
      const res = await fetch(`/api/upload?filename=${encodeURIComponent(photo.name)}&title=${encodeURIComponent(title || 'Nouvelle création')}&price=${price || ''}`, { method: 'POST', body: photo });
      const data = await res.json();
      if (res.ok) { alert('Publié ! ✨'); window.location.reload(); }
      else alert('Erreur: ' + (data.error || 'vérifie le token dans Vercel'));
    } catch { alert('Erreur réseau, réessaie'); }
  };

  const supprimer = async (c) => {
    if (!confirm(`Supprimer "${c.title}" ?`)) return;
    const id = c.id || c.image;
    await fetch(`/api/delete?id=${encodeURIComponent(id)}`, { method: 'POST' });
    alert('Supprimé');
    window.location.reload();
  };

  const filtered = filter === 'Tout' ? creations : creations.filter(c => c.category === filter);

  return (
    <section id="creations" className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">✦ Collection Exclusive ✦</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Nos Créations</h2>
        <p className="text-gray-500 mt-2">Chaque pièce est cousue à la main, avec amour à Douala</p>
        <div className="w-20 h-1 bg-[#C08A3E] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* ZONE BRENDA - ELLE CLIQUE, ÇA PREND LA PHOTO DANS LE TÉLÉPHONE */}
      {isOwner && (
        <div className="max-w-md mx-auto mb-8 bg-[#FFF8F0] p-4 rounded-[24px] border border-[#C08A3E]/20">
          <p className="text-center font-bold mb-3">✨ Bonjour Brenda, ajoute une création</p>
          <div className="grid grid-cols-2 gap-3">
            {/* BOUTON 1 : PRENDRE PHOTO - OUVRE APPAREIL PHOTO */}
            <label className="flex flex-col items-center justify-center bg-black text-white py-4 rounded-2xl font-bold cursor-pointer active:scale-95 transition text-center">
              <span className="text-2xl">📷</span>
              <span className="text-sm mt-1">Prendre une photo</span>
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={choisirPhoto} />
            </label>
            {/* BOUTON 2 : GALERIE - PREND PHOTO DÉJÀ DANS LE TÉLÉPHONE */}
            <label className="flex flex-col items-center justify-center bg-gradient-to-r from-[#C08A3E] to-[#E8B85C] text-white py-4 rounded-2xl font-bold cursor-pointer active:scale-95 transition text-center shadow-lg">
              <span className="text-2xl">🖼️</span>
              <span className="text-sm mt-1">Dans ma galerie</span>
              <input type="file" accept="image/*" className="hidden" onChange={choisirPhoto} />
            </label>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">Tu cliques, ton téléphone s’ouvre, tu choisis.</p>
        </div>
      )}

      {/* APRES QU'ELLE A PRIS LA PHOTO */}
      {isOwner && preview && (
        <div className="max-w-md mx-auto bg-white p-4 rounded-[24px] shadow-2xl mb-8 border">
          <img src={preview} className="w-full h-80 object-cover rounded-[18px]" />
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="✨ Nom de la robe ex: Robe Wax Rouge" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-4" />
          <input value={price} onChange={e => setPrice(e.target.value)} placeholder="💰 Prix ex: 25000" type="number" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-3" />
          <button onClick={publier} className="w-full bg-black text-white p-4 rounded-2xl mt-4 font-bold">PUBLIER MA CRÉATION →</button>
          <button onClick={() => { setPreview(null); setPhoto(null); }} className="w-full text-sm text-gray-400 mt-2">↩ Changer de photo</button>
        </div>
      )}

      <div className="flex gap-2 justify-center flex-wrap mb-8">
        {['Tout', 'Robe', 'Ensemble', 'Jupe', 'Accessoire'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-5 py-2 rounded-full text-sm font-bold transition ${filter === f ? 'bg-black text-white' : 'bg-white border shadow-sm'}`}>{f}</button>
        ))}
      </div>

      {creations.length === 0 && (
        <div className="text-center py-16 bg-[#FFF8F0] rounded-[24px]">
          <p className="text-5xl mb-3">👗</p>
          <p className="font-bold">Bientôt de nouvelles créations...</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((c, i) => (
          <div key={c.id || i} className="group relative bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition">
            {isOwner && (
              <button onClick={() => supprimer(c)} className="absolute top-3 right-3 z-10 bg-red-500 text-white w-8 h-8 rounded-full font-bold shadow-lg">✕</button>
            )}
            <div className="relative overflow-hidden">
              <img src={c.image} className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition duration-500" />
              <span className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-[11px] font-bold uppercase">Nouveau</span>
              <span className="absolute bottom-3 right-3 bg-[#C08A3E] text-white px-3 py-1.5 rounded-full text-sm font-bold shadow">{c.price} FCFA</span>
            </div>
            <div className="p-4">
              <h3 className="font-serif font-bold text-lg leading-tight">{c.title}</h3>
              <p className="text-gray-400 text-xs mt-1">S.B.L • Fait main à Douala</p>
              <a href={`https://wa.me/237XXXXXXXXX?text=Bonjour, je veux: ${encodeURIComponent(c.title)}`} className="block text-center bg-[#25D366] text-white py-2.5 rounded-full font-bold text-sm mt-3">Commander sur WhatsApp</a>
              {isOwner && <button onClick={() => supprimer(c)} className="w-full text-center bg-red-50 text-red-500 py-2 rounded-full font-bold text-sm mt-2">🗑 Supprimer cette création</button>}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        {!isOwner ? (
          <button onClick={() => setShowLock(!showLock)} className="text-gray-300 text-xs">🔒</button>
        ) : (
          <button onClick={() => { localStorage.removeItem('sbl_owner'); setIsOwner(false); }} className="text-xs text-gray-400 underline">Se déconnecter</button>
        )}
        {showLock && !isOwner && (
          <div className="max-w-[240px] mx-auto mt-2 bg-white p-3 rounded-2xl shadow-xl border">
            <p className="text-xs font-bold mb-2">Espace Brenda - SBL DE LUXE</p>
            <input value={code} onChange={e => setCode(e.target.value)} type="text" placeholder="CODE SECRET" className="w-full border p-2.5 rounded-xl text-center tracking-[0.3em] uppercase font-bold" />
            <button onClick={unlock} className="w-full bg-black text-white py-2.5 rounded-xl mt-2 font-bold text-sm">Entrer</button>
          </div>
        )}
      </div>
    </section>
  );
}
