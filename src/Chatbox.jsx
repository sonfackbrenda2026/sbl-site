import { useState } from 'react';

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Salut ✨ Bienvenue chez SBL de Luxe ! Raconte-moi, tu veux quel modèle ? Envoie-moi une description, je t’aide.' }
  ]);

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(m => [...m, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    const history = messages.map(m => ({ role: m.role === 'bot' ? 'model' : 'user', parts: [{ text: m.text }] }));

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg, history })
    });
    const data = await res.json();
    setMessages(m => [...m, { role: 'bot', text: data.reply }]);
    setLoading(false);
  };

  return (
    <>
      {!open && <button onClick={() => setOpen(true)} style={{ position: 'fixed', bottom: '20px', right: '20px', width: '60px', height: '60px', borderRadius: '50%', background: 'black', color: '#C08A3E', fontSize: '28px', border: '2px solid #C08A3E', zIndex: 999, cursor: 'pointer' }}>💬</button>}
      {open && (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', width: '340px', maxWidth: '92vw', height: '480px', background: 'white', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.3)', zIndex: 999, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ background: 'black', color: 'white', padding: '14px', display: 'flex', justifyContent: 'space-between' }}>
            <div><b style={{ color: '#C08A3E' }}>SBL de Luxe ✨ - Assistante IA</b><br/><span style={{ fontSize: '11px', color: '#aaa' }}>Intelligente - Répond instantanément</span></div>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '18px', cursor: 'pointer' }}>✕</button>
          </div>
          <div style={{ flex: 1, padding: '12px', overflowY: 'auto', background: '#FFF8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.role === 'bot' ? 'flex-start' : 'flex-end', background: m.role === 'bot' ? 'white' : 'black', color: m.role === 'bot' ? 'black' : 'white', padding: '10px 12px', borderRadius: '15px', maxWidth: '85%', fontSize: '14px' }}>{m.text}</div>
            ))}
            {loading && <div style={{ fontSize: '13px', color: '#999' }}>Brenda est en train d’écrire... ✨</div>}
          </div>
          <div style={{ padding: '10px', display: 'flex', gap: '6px' }}>
            <input value={input} onChange={e => set
