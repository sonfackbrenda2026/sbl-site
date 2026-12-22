import { useState } from 'react';

export default function EnvoyerModele() {
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [type, setType] = useState('Robe');
  const [date, setDate] = useState('');
  const [details, setDetails] = useState('');

  const choisirPhoto = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  };

  const envoyer = () => {
    if (!photo) return alert('Choisis d’abord la photo de ton modèle 📸');
    const message = `Bonjour SBL de Luxe ✨, je veux que vous me fassiez ce modèle :\n\n- Type : ${type}\n- Pour le : ${date || 'à discuter'}\n- Détails : ${details || 'Voir photo'}\n\nJ’ai la photo, je vous l’envoie juste après ce message.`;
    const url = `https://wa.me/237673398425?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    alert('WhatsApp va s’ouvrir. N’oublie pas d’envoyer la photo juste après ton message ! 📸');
  };

  return (
    <section id="envoyer-modele" style={{ padding: '60px 20px', background: '#FFF8F0', textAlign: 'center' }}>
      <p style={{ color: '#C08A3E', letterSpacing: '3px', fontSize: '12px', fontWeight: 'bold' }}>✦ SUR-MESURE ✦</p>
      <h2 style={{ fontSize: '32px', fontFamily: 'serif' }}>Envoie ton modèle</h2>
      <p style={{ color: '#666', maxWidth: '500px', margin: '10px auto 25px' }}>
        Tu as vu une robe sur TikTok, Instagram ou Pinterest ? Envoie la photo, Brenda te la coud exactement comme tu veux.
      </p>

      <div style={{ maxWidth: '480px', margin: '0 auto', background: 'white', padding: '20px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
        <label style={{ display: 'block', background: preview ? 'transparent' : '#FFF8F0', border: '2px dashed #C08A3E', borderRadius: '18px', padding: preview ? '0' : '30px', cursor: 'pointer', overflow: 'hidden' }}>
          {preview ? <img src={preview} style={{ width: '100%', height: '300px', objectFit: 'cover' }} /> : <>📸 <br/><b>Clique pour choisir la photo du modèle</b><br/><span style={{ fontSize: '12px', color: '#999' }}>Depuis ta galerie</span></>}
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={choisirPhoto} />
        </label>

        <div style={{ display: 'flex', gap: '8px', marginTop: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['Robe', 'Ensemble', 'Jupe', 'Tenue Homme', 'Mariage'].map(t => (
            <button key={t} onClick={() => setType(t)} style={{ padding: '8px 14px', borderRadius: '20px', border: 'none', background: type === t ? 'black' : '#f1f1f1', color: type === t ? 'white' : 'black', fontWeight: 'bold' }}>{t}</button>
          ))}
        </div>

        <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ width: '100%', padding: '13px', borderRadius: '12px', border: '1px solid #eee', marginTop: '15px' }} />
        <textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="Ex: Je veux la même robe mais en rouge, taille M, pour un mariage..." style={{ width: '100%', padding: '13px', borderRadius: '12px', border: '1px solid #eee', marginTop: '10px', minHeight: '80px' }} />

        <button onClick={envoyer} style={{ width: '100%', background: '#25D366', color: 'white', padding: '15px', borderRadius: '15px', border: 'none', fontWeight: 'bold', fontSize: '16px', marginTop: '15px' }}>
          Envoyer à Brenda sur WhatsApp →
        </button>
        <p style={{ fontSize: '11px', color: '#aaa', marginTop: '8px' }}>Après, envoie la photo dans WhatsApp, c’est automatique.</p>
      </div>
    </section>
  );
}
