import { useState, useEffect } from 'react';

const CODE_BRENDA = 'SBLDL';

export default function Creations() {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Robe');
  const [isOwner, setIsOwner] = useState(false);
  const [showLock, setShowLock] = useState(false);
  const [code, setCode] = useState('');
  const [filter, setFilter] = useState('Tout');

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
          title: c.title || c.name || 'Nouvelle création',
          price: c.price || '',
          category: c.category || 'Robe',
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
      alert('Bienvenue Brenda ✨');
    } else alert('Mauvais code');
  };

  const choisirPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  };

  const publier = async () => {
    if (!photo) return alert('Choisis une photo d’abord');
    if (!title.trim()) return alert('Mets un nom pour la robe');
    try {
      const res = await fetch(
        `/api/upload?filename=${encodeURIComponent(photo.name)}&title=${encodeURIComponent(title)}&price=${encodeURIComponent(price)}&category=${encodeURIComponent(category)}`,
        { method: 'POST', body: photo }
      );
      const data = await res.json();
      if (res.ok) {
        alert('Publié ! ✨');
        setPreview(null);
        setPhoto(null);
        setTitle('');
        setPrice('');
        load();
      } else alert('Erreur: ' + (data.error || 'vérifie le token dans Vercel'));
    } catch {
      alert('Erreur réseau, réessaie');
    }
  };

  const supprimer = async (c) => {
    if (!confirm(`Supprimer "${c.title}" ?`)) return;
    await fetch(`/api/delete?id=${encodeURIComponent(c.url)}`, { method: 'POST' });
    alert('Supprimé');
    load();
  };

  const filtered = filter === 'Tout' ? creations : creations.filter((c) => c.category === filter);

  return (
    <section id="creations" className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-[#C08A3E] tracking-[0.3em] text-xs font-bold uppercase">✦ Collection Exclusive ✦</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Nos Créations</h2>
        <p className="text-gray-500 mt-2">Chaque pièce est cousue à la main, avec amour à Douala</p>
        <div className="w-20 h-1 bg-[#C08A3E] mx-auto mt-4 rounded-full"></div>
      </div>

      {isOwner && (
        <div className="max-w-md mx-auto mb-8 bg-[#FFF8F0] p-4 rounded-[24px] border border-[#C08A3E]/20">
          <p className="text-center font-bold mb-3">✨ Bonjour Brenda, ajoute une création</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col items-center justify-center bg-black text-white py-4 rounded-2xl font-bold cursor-pointer active:scale-95 transition text-center">
              <span className="text-2xl">📷</span>
              <span className="text-sm mt-1">Prendre une photo</span>
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={choisirPhoto} />
            </label>
            <label className="flex flex-col items-center justify-center bg-gradient-to-r from-[#C08A3E] to-[#E8B85C] text-white py-4 rounded-2xl font-bold cursor-pointer active:scale-95 transition text-center shadow-lg">
              <span className="text-2xl">🖼️</span>
              <span className="text-sm mt-1">Dans ma galerie</span>
              <input type="file" accept="image/*" className="hidden" onChange={choisirPhoto} />
            </label>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">Tu cliques, ton téléphone s’ouvre, tu choisis.</p>
        </div>
      )}

      {isOwner && preview && (
        <div className="max-w-md mx-auto bg-white p-4 rounded-[24px] shadow-2xl mb-8 border">
          <img src={preview} alt="Aperçu" className="w-full h-80 object-cover rounded-[18px]" />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="✨ Nom de la robe ex: Robe Wax Rouge" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-4" />
          <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="💰 Prix ex: 25000" type="number" className="w-full border-2 border-gray-100 focus:border-[#C08A3E] outline-none p-3.5 rounded-2xl mt-3" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border-2 border-gray-100 p-3.5 rounded-2xl mt-3">
            {['Robe', 'Ensemble', 'Jupe', 'Accessoire'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <button onClick={publier} className="w-full bg-black text-white p-4
