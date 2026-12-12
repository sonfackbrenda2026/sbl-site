import { useEffect, useState } from 'react';

const CSV_URL = 'https://docs.google.com/spreadsheets/d/1PFFQRBrA71ytORIXrlPeCKZq9R5ob1--DuyDEapASxs/export?format=csv';

function driveToDirect(link = '') {
  // Google Form donne un lien drive.google.com/file/d/ID/view -> on le transforme en image affichable
  const m = link.match(/\/d\/([^/]+)/);
  if (m) return `https://drive.google.com/uc?export=view&id=${m[1]}`;
  return link;
}

function parseCSV(text) {
  const rows = [];
  let row = [], cur = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') { inQ = !inQ; }
    else if (c === ',' && !inQ) { row.push(cur); cur = ''; }
    else if (c === '\n' && !inQ) { row.push(cur); rows.push(row); row = []; cur = ''; }
    else if (c !== '\r') cur += c;
  }
  if (cur) { row.push(cur); rows.push(row); }
  return rows;
}

export default function Creations() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('Tous');

  useEffect(() => {
    fetch(CSV_URL).then(r => r.text()).then(text => {
      const rows = parseCSV(text).slice(1); // on saute l'entête
      const data = rows.filter(r => r[1]).map((r, i) => ({
        id: i,
        title: r[1] || '',
        category: r[2] || 'Robe',
        price: r[3] || '',
        image: driveToDirect(r[4] || ''),
      }));
      setItems(data.reverse()); // les plus récentes d'abord
    });
  }, []);

  const cats = ['Tous', 'Robe', 'Pagne', 'Homme', 'Enfant', 'Mariage', 'Soirée'];
  const shown = filter === 'Tous' ? items : items.filter(x => x.category === filter);

  return (
    <section id="creations" style={{ padding: '40px 20px', background: '#000', color: '#fff' }}>
      <h2 style={{ textAlign: 'center', color: '#D4AF37' }}>Nos Créations</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', margin: '20px 0' }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{ padding: '8px 14px', borderRadius: 20, border: '1px solid #D4AF37', background: filter === c ? '#D4AF37' : 'transparent', color: filter === c ? '#000' : '#fff' }}>{c}</button>
        ))}
      </div>
      {shown.length === 0 && <p style={{ textAlign: 'center' }}>Aucune création pour le moment. Brenda va bientôt ajouter ses robes !</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 20, maxWidth: 1000, margin: '0 auto' }}>
        {shown.map(it => (
          <div key={it.id} style={{ background: '#111', borderRadius: 12, overflow: 'hidden', border: '1px solid #333' }}>
            {it.image && <img src={it.image} alt={it.title} style={{ width: '100%', height: 300, objectFit: 'cover' }} />}
            <div style={{ padding: 15 }}>
              <h3 style={{ margin: 0 }}>{it.title}</h3>
              <p style={{ color: '#D4AF37', margin: '5px 0' }}>{it.category} - {it.price} FCFA</p>
              <a href={`https://wa.me/237673398425?text=Bonjour SBL, je veux ${it.title}`} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', background: '#D4AF37', color: '#000', padding: 10, borderRadius: 8, textDecoration: 'none', fontWeight: 'bold' }}>Commander sur WhatsApp</a>
            </div>
          </div>
        ))}
      </div>
      <p style={{ textAlign: 'center', marginTop: 30 }}>
        <a href="https://docs.google.com/forms/d/1E4TbbAuOmJ3im9I4ftCPHB8bJ4Xw4RI9503-zAzCbyU/edit" style={{ color: '#D4AF37' }}>Brenda : Ajouter une création ici</a>
      </p>
    </section>
  );
}
