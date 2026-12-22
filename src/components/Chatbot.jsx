import { useState } from 'react';

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour ✨ Bienvenue chez SBL de Luxe ! Tu veux voir les modèles, envoyer ton modèle, ou connaitre les prix ?' }
  ]);
  const [input, setInput] = useState('');

  const repondre = (texte) => {
    const t = texte.toLowerCase();
    let reponse = '';

    if (t.includes('prix') || t.includes('coute') || t.includes('combien')) {
      reponse = 'Nos prix commencent à 15 000 FCFA. Envoie-moi la photo de ton modèle et Brenda te donne le prix exact 💰';
    } else if (t.includes('modele') || t.includes('modèle') || t.includes('robe') || t.includes('voir')) {
      reponse = 'Tu peux voir toutes nos créations dans "Nos Créations" 👗 Ou envoie ton propre modèle dans "Envoyer mon modèle" 📸';
    } else if (t.includes('commande') || t.includes('commander') || t.includes('acheter')) {
      reponse = 'Pour commander, clique sur "Commander sur WhatsApp" sur la robe que tu aimes, ou envoie ton modèle. Brenda te répond vite ❤️';
    } else if (t.includes('bonjour') || t.includes('salut') || t.includes('cc')) {
      reponse = 'Bonjour ma belle ✨ Comment je peux t\'aider ? Tu veux une robe, un ensemble ?';
    } else if (t.includes('douala') || t.includes('livraison') || t.includes('ou')) {
      reponse = 'On est à Douala. On fait la livraison partout à Douala et on expédie aussi dans les autres villes 🇨🇲';
    } else {
      reponse = 'Je t\'ai comprise 🥰 Pour un prix exact, envoie ta photo dans "Envoyer mon modèle", ou écris à Brenda sur WhatsApp en cliquant ici : https://wa.me/237673398425';
    }

    setMessages((prev) => [...prev, { from: 'bot', text: reponse }]);
  };

  const envoyer = () => {
    if (!input.trim()) return;
    const texte = input;
    setMessages((prev) => [...prev, { from: 'user', text: texte }]);
    setInput('');
    setTimeout(() => repondre(texte), 400);
  };

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '16px', zIndex: 9999 }}>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{ background: '#C08A3E', color: 'white', border: 'none', width: '60px', height: '60px', borderRadius: '50%', fontSize: '26px', boxShadow: '0 8px 20px rgba(0,0,0,0.25)', cursor: 'pointer' }}
        >
          💬
        </button>
      )}

      {open && (
        <div style={{ width: '320px', maxWidth: 'calc(100vw - 32px)', background: 'white', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.25)', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '420px' }}>
          <div style={{ background: 'black', color: 'white', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: '800' }}>SBL de Luxe ✨</div>
              <div style={{ fontSize: '11px', color: '#C08A3E' }}>En ligne • Répond instantanément</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: 'transparent', color: 'white', border: 'none', fontSize: '20px', cursor: 'pointer' }}>X</button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '12px', background: '#FFF8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start', background: m.from === 'user' ? '#C08A3E' : 'white', color: m.from === 'user' ? 'white' : 'black', padding: '10px 12px', borderRadius: '16px', maxWidth: '85%', fontSize: '13px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                {m.text}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', padding: '10px', gap: '8px', background: 'white' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') envoyer(); }}
              placeholder="Ecris ton message..."
              style={{ flex: 1, padding: '11px', borderRadius: '20px', border: '1px solid #EEE', outline: 'none' }}
            />
            <button onClick={envoyer} style={{ background: '#C08A3E', color: 'white', border: 'none', padding: '0 16px', borderRadius: '20px', fontWeight: '800', cursor: 'pointer' }}>Envoyer</button>
          </div>
        </div>
      )}
    </div>
  );
}
