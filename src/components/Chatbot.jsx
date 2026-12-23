import { useState } from 'react';

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour ✨ Bienvenue chez SBL de Luxe ! Tu es une femme ou un homme ? On a des modèles pour tout le monde ❤️' }
  ]);
  const [input, setInput] = useState('');

  const repondre = (texte) => {
    const t = texte.toLowerCase();
    let reponse = '';

    if (t.includes('homme')) {
      reponse = 'Parfait Monsieur 😎 On fait aussi des ensembles hommes, boubous, costumes sur-mesure. Tu veux voir les modèles hommes ou envoyer ta photo de modèle ?';
    } else if (t.includes('femme') || t.includes('dame')) {
      reponse = 'Super ma belle 👗 On a robes, ensembles, jupes, tout en sur-mesure. Tu veux voir "Nos Créations" ou envoyer ton propre modèle ?';
    } else if (t.includes('merci')) {
      reponse = 'Avec plaisir 🥰 Tu as une autre question ? Je suis là ! Sinon écris à Brenda sur WhatsApp pour commander.';
    } else if (t.includes('prix') || t.includes('coute') || t.includes('combien')) {
      reponse = 'Ça dépend du modèle 💰 Robe simple : à partir de 15 000 FCFA, Ensemble : 25 000 FCFA, Sur-mesure : sur devis. Envoie ta photo pour le prix exact.';
    } else if (t.includes('mesure') || t.includes('prendre') || t.includes('taille') || t.includes('fesse') || t.includes('tour')) {
      reponse = 'Pour prendre tes mesures : 1. Tour de poitrine 2. Tour de taille 3. Tour de hanches / fesses 4. Longueur. Prends avec un mètre ruban, pas serré. Tu peux envoyer tout ça à Brenda sur WhatsApp 📏';
    } else if (t.includes('modele') || t.includes('modèle') || t.includes('robe') || t.includes('voir')) {
      reponse = 'Va dans "Nos Créations" en haut 👆 Tu vas voir toutes les robes. Tu as aimé une ? Clique sur "Commander sur WhatsApp".';
    } else if (t.includes('commande') || t.includes('commander') || t.includes('acheter') || t.includes('veux')) {
      reponse = 'Pour commander : envoie ta photo dans "Envoyer mon modèle", Brenda te donne le prix et tu confirmes sur WhatsApp ❤️';
    } else if (t.includes('bonjour') || t.includes('salut') || t.includes('cc') || t.includes('hello')) {
      reponse = 'Bonjour ✨ Bienvenue ! Tu veux une robe, un ensemble, ou tu veux envoyer ton modèle ?';
    } else if (t.includes('douala') || t.includes('livraison') || t.includes('ou') || t.includes('ville')) {
      reponse = 'On est à Douala 🇨🇲 On livre partout à Douala, et on expédie aussi à Yaoundé, Nkongsamba, Bafoussam.';
    } else {
      reponse = 'Je ne suis pas sûre d\'avoir compris 🥺 Clique sur un bouton en bas, ou écris à Brenda directement sur WhatsApp, elle va te répondre elle-même.';
    }
    setMessages((prev) => [...prev, { from: 'bot', text: reponse }]);
  };

  const envoyer = (texteDirect) => {
    const texte = texteDirect || input;
    if (!texte.trim()) return;
    setMessages((prev) => [...prev, { from: 'user', text: texte }]);
    setInput('');
    setTimeout(() => repondre(texte), 400);
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '16px', zIndex: 9999 }}>
      {!open && (
        <button onClick={() => setOpen(true)} style={{ background: '#C08A3E', color: 'white', border: 'none', width: '60px', height: '60px', borderRadius: '50%', fontSize: '26px', boxShadow: '0 8px 20px rgba(0,0,0,0.25)', cursor: 'pointer' }}>💬</button>
      )}
      {open && (
        <div style={{ width: '320px', maxWidth: 'calc(100vw - 32px)', background: 'white', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.25)', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '460px' }}>
          <div style={{ background: 'black', color: 'white', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><div style={{ fontWeight: '800' }}>SBL de Luxe ✨</div><div style={{ fontSize: '11px', color: '#C08A3E' }}>En ligne • Répond instantanément</div></div>
            <button onClick={() => setOpen(false)} style={{ background: 'transparent', color: 'white', border: 'none', fontSize: '20px', cursor: 'pointer' }}>X</button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px', background: '#FFF8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start', background: m.from === 'user' ? '#C08A3E' : 'white', color: m.from === 'user' ? 'white' : 'black', padding: '10px 12px', borderRadius: '16px', maxWidth: '85%', fontSize: '13px' }}>{m.text}</div>
            ))}
          </div>
          {/* BOUTONS RAPIDES - PLUS BESOIN D'ECRIRE */}
          <div style={{ display: 'flex', gap: '6px', padding: '8px', overflowX: 'auto', background: 'white', borderTop: '1px solid #EEE' }}>
            <button onClick={() => envoyer('Je veux voir les prix')} style={{ whiteSpace: 'nowrap', background: '#FFF0D9', border: '1px solid #C08A3E', padding: '7px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>💰 Prix</button>
            <button onClick={() => envoyer('Je veux envoyer mon modèle')} style={{ whiteSpace: 'nowrap', background: '#FFF0D9', border: '1px solid #C08A3E', padding: '7px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>📸 Envoyer modèle</button>
            <a href="https://wa.me/237673398425" target="_blank" rel="noreferrer" style={{ whiteSpace: 'nowrap', background: '#25D366', color: 'white', padding: '7px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', textDecoration: 'none' }}>Parler à Brenda</a>
          </div>
          <div style={{ display: 'flex', padding: '10px', gap: '8px', background: 'white' }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') envoyer(); }} placeholder="Ecris ton message..." style={{ flex: 1, padding: '11px', borderRadius: '20px', border: '1px solid #EEE', outline: 'none' }} />
            <button onClick={() => envoyer()} style={{ background: '#C08A3E', color: 'white', border: 'none', padding: '0 16px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>Envoyer</button>
          </div>
        </div>
      )}
    </div>
  );
}
