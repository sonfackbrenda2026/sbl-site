import { useState, useEffect } from 'react';

const CODE_BRENDA = 'SBLDL';

export default function Creations() {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isVideo, setIsVideo] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Robe');
  const [isOwner, setIsOwner] = useState(false);
  const [showLock, setShowLock] = useState(false);
  const [code, setCode] = useState('');
  const [filter, setFilter] = useState('Tout');
  const [uploading, setUploading] = useState(false);

  const estVideo = (url) => {
    if (!url) return false;
    const u = url.toLowerCase().split('?')[0];
    return u.endsWith('.mp4') || u.endsWith('.mov') || u.endsWith('.webm') || u.endsWith('.m4v');
  };

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/list?t=' + Date.now());
      const data = await res.json();
      const list = Array.isArray(data) ? data : [];
      const mapped = list
        .filter((c) => c.url && !c.url.endsWith('.json'))
        .map((c) => ({
          id: c.id || c.url,
          image: c.image || c.url,
          url: c.url,
          title: c.title || c.name || 'Nouvelle creation',
          price: c.price || '',
          category: c.category || 'Robe',
          type: c.type || (estVideo(c.image || c.url) ? 'video' : 'image'),
        }));
      setCreations(mapped);
    } catch {
      setCreations([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (localStorage.getItem('sbl_owner') === 'yes') setIsOwner(true);
    load();
  }, []);

  const unlock = () => {
    if (code.toUpperCase().trim() === CODE_BRENDA) {
      setIsOwner(true);
      localStorage.setItem('sbl_owner', 'yes');
      setShowLock(false);
      setCode('');
      alert("Bienvenue Brenda");
    } else alert("Mauvais code");
  };

  const choisirPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhoto(f);
    setIsVideo(f.type.startsWith('video'));
    setPreview(URL.createObjectURL(f));
  };

  const publier = async () => {
    if (!photo) return alert("Choisis une photo ou video dabord");
    if (!title.trim()) return alert("Mets un nom pour la robe");
    if (uploading) return;
    setUploading(true);
    try {
      const { upload } = await import('@vercel/blob/client');
      const blob = await upload(photo.name, photo, {
        access: 'public',
        handleUploadUrl: '/api/upload-url',
      });
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: blob.url, title, price, category, type: isVideo ? 'video' : 'image' })
      });
      if (res.ok) {
        alert("Publie !");
        setPreview(null);
        setPhoto(null);
        setIsVideo(false);
        setTitle('');
        setPrice('');
        load();
      } else {
        alert("Erreur save, reessaie");
      }
    } catch (e) {
      alert("Erreur: " + e.message);
    }
    setUploading(false);
  };

  const supprimer = async (c) => {
    if (!confirm("Supprimer " + c.title + " ?")) return;
    const urlASupprimer = c.image || c.url;
    try {
      const res = await fetch(`/api/delete?id=${encodeURIComponent(urlASupprimer)}`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        alert("Supprime");
        load();
      } else {
        alert("Erreur suppression: " + (data.error || "inconnue"));
      }
    } catch {
      alert("Erreur reseau");
    }
  };

  const filtered = filter === 'Tout' ? creations : creations.filter((c) => c.category === filter);

  return (
    <section id="creations" className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">Collection Exclusive</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Nos Creations</h2>
        <p className="text-gray-500 mt-2">Chaque piece est cousue a la main, avec amour a Nkongsamba</p>
        <div className="w-20 h-1 bg-[#C08A3E] mx-auto mt-4 rounded-full"></div>
      </div>

      {isOwner && (
        <div className="max-w-md mx-auto mb-8 bg-[#FFF8F0] p-4 rounded-[24px] border border-[#C08A3E]/20">
          <p className="text-center font-bold mb-3">Bonjour Brenda, ajoute une creation</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col items-center justify-center bg-black text-white py-4 rounded-2xl font-bold cursor-pointer active:scale-95 transition text-center">
              <span className="text-2xl">Photo / Video</span>
              <span className="text-sm mt-1">Prendre une photo ou video</span>
              <input type="file" accept="image/*,video/*" capture="environment" className="hidden" onChange={choisirPhoto} />
            </label>
            <label className="flex flex-col items-center justify-center bg-gradient-to-r from-[#C08A3E] to-[#E8B85C] text-white py-4 rounded-2xl font-bold cursor-pointer active:scale-95 transition text-center shadow-lg">
              <span className="text-2xl">Galerie</span>
              <span className="text-sm mt-1">Photo ou video de la galerie</span>
              <input type="file" accept="image/*,video/*" className="hidden" onChange={choisirPhoto} />
            </label>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">Video courte 10 a 30 secondes, en vertical.</p>
        </div>
      )}

      {isOwner && preview && (
        <div className="max-w-md mx-auto bg-white p-4 rounded-[24px] shadow-2xl mb-8 border">
          {isVideo ? (
            <video src={preview} controls className="w-full h-80 object-cover rounded-[18px]" />
          ) : (
            <img src={preview} alt="Apercu" className="w-full h-80 object-cover rounded-[18px]" />
          )}
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Nom de la robe ex: Robe Wax Rouge" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-4" />
          <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Prix ex: 25000" type="number" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-3" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border-2 border-gray-100 p-3.5 rounded-2xl mt-3">
            {['Robe', 'Ensemble', 'Jupe', 'Accessoire'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={publier} disabled={uploading} className="w-full bg-black text-white p-4 rounded-2xl mt-4 font-bold disabled:opacity-50">
            {uploading ? 'ENVOI EN COURS, PATIENTE...' : 'PUBLIER MA CREATION'}
          </button>
          <button onClick={() => { setPreview(null); setPhoto(null); setIsVideo(false); }} className="w-full text-sm text-gray-400 mt-2">Changer de photo / video</button>
        </div>
      )}

      <div className="flex gap-2 justify-center flex-wrap mb-8">
        {['Tout', 'Robe', 'Ensemble', 'Jupe', 'Accessoire'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`px-5 py-2 rounded-full text-sm font-bold transition ${filter === f ? 'bg-black text-white' : 'bg-white border shadow-sm'}`}>{f}</button>
        ))}
      </div>

      {loading && <p className="text-center py-10 text-gray-400">Chargement...</p>}

      {!loading && creations.length === 0 && (
        <div className="text-center py-16 bg-[#FFF8F0] rounded-[24px]">
          <p className="text-5xl mb-3">Robe</p>
          <p className="font-bold">Bientot de nouvelles creations...</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((c) => (
          <div key={c.id} className="group relative bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition">
            {isOwner && (
              <button onClick={() => supprimer(c)} className="absolute top-3 right-3 z-10 bg-red-500 text-white w-8 h-8 rounded-full font-bold shadow-lg">X</button>
            )}
            <div className="relative overflow-hidden">
              {c.type === 'video' || estVideo(c.image) ? (
                <video src={c.image} controls muted loop playsInline preload="metadata" className="w-full h-64 md:h-80 object-cover" />
              ) : (
                <img src={c.image} alt={c.title} className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition duration-500" />
              )}
              <span className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-[11px] font-bold uppercase">{c.category}</span>
              {c.type === 'video' && <span className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-[11px] font-bold">VIDEO</span>}
              {c.price && <span className="absolute bottom-3 right-3 bg-[#C08A3E] text-white px-3 py-1.5 rounded-full text-sm font-bold shadow">{c.price} FCFA</span>}
            </div>
            <div className="p-4">
              <h3 className="font-serif font-bold text-lg leading-tight">{c.title}</h3>
              <p className="text-gray-400 text-xs mt-1">S.B.L - Fait main a Nkongsamba</p>
              <a href={`https://wa.me/237673398425?text=${encodeURIComponent('Bonjour, je veux: ' + c.title)}`} className="block text-center bg-[#25D366] text-white py-2.5 rounded-full font-bold text-sm mt-3">Commander sur WhatsApp</a>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        {!isOwner ? (
          <button onClick={() => setShowLock(!showLock)} className="text-gray-300 text-xs">Cadenas</button>
        ) : (
          <button onClick={() => { localStorage.removeItem('sbl_owner'); setIsOwner(false); }} className="text-xs text-gray-400 underline">Se deconnecter</button>
        )}
        {showLock && !isOwner && (
          <div className="max-w-[240px] mx-auto mt-2 bg-white p-3 rounded-2xl shadow-xl border">
            <p className="text-xs font-bold mb-2">Espace Brenda - SBL DE LUXE</p>
            <input value={code} onChange={(e) => setCode(e.target.value)} type="text" placeholder="CODE SECRET" className="w-full border p-2.5 rounded-xl text-center tracking-[0.3em] uppercase font-bold" />
            <button onClick={unlock} className="w-full bg-black text-white py-2.5 rounded-xl mt-2 font-bold text-sm">Entrer</button>
          </div>
        )}
      </div>
    </section>
  );
}
