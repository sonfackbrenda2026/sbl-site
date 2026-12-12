import { useState, useEffect } from 'react';

export default function Creations() {
  const [creations, setCreations] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    fetch('/api/list').then(r => r.json()).then(setCreations).catch(() => {});
  }, []);

  const choisirPhoto = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  };

  const publier = async () => {
    if (!photo) return alert('Choisis d’abord une photo');
    const res = await fetch(`/api/upload?filename=${photo.name}&title=${encodeURIComponent(title || 'Nouvelle création')}&price=${price || ''}`, { method: 'POST', body: photo });
    if (res.ok) { alert('Publié !'); window.location.reload(); }
    else alert('Erreur, réessaie');
  };

  return (
    <section id="creations" className="py-16 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Nos Créations</h2>

      {/* BOUTON BRENDA - C'est lui qui ouvre la galerie du téléphone */}
      <label className="block bg-[#C08A3E] text-white text-center py-4 rounded-full font-bold text-lg my-4 cursor-pointer">
        📸 + Ajouter une création
        <input type="file" accept="image/*" className="hidden" onChange={choisirPhoto} />
      </label>

      {/* Quand elle a choisi la photo, on lui montre ça */}
      {preview && (
        <div className="bg-white p-4 rounded-2xl shadow mb-6">
          <img src={preview} className="w-full h-72 object-cover rounded-xl" />
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Nom de la robe" className="w-full border p-3 rounded-xl mt-3" />
          <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Prix ex: 25000" type="number" className="w-full border p-3 rounded-xl mt-3" />
          <button onClick={publier} className="w-full bg-black text-white p-3 rounded-xl mt-3 font-bold">PUBLIER</button>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {creations.map((c, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow">
            <img src={c.image} className="w-full h-64 object-cover" />
            <div className="p-3"><h3 className="font-bold">{c.title}</h3><p className="text-[#C08A3E] font-bold">{c.price} FCFA</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
