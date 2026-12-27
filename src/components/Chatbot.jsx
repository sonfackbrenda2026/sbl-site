import React, { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Bonjour, bienvenue chez SBL, Sonfack Brenda Lyncie. Je suis là pour t'aider. Tu veux une robe, un ensemble, ou tu veux envoyer ton modèle ?" }
  ]);
  const [input, setInput] = useState('');
  const [ouvert, setOuvert] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, ouvert]);

  const repondre = async (texte) => {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ message: texte })
      });
      const data = await res.json();
      const reponse = data.reply || data.text || "Désolé, je n'ai pas compris, réessaie.";
      setMessages((prev) => [...prev, { from: 'bot', text: reponse }]);
    } catch (e) {
      setMessages((prev) => [...prev, { from: 'bot', text: "Je suis là, mais j'ai eu un petit souci de connexion. Réessaie." }]);
    }
  };

  const envoyer = () => {
    const texte = input.trim();
    if (!texte) return;
    setMessages((prev) => [...prev, { from: 'user', text: texte }]);
    setInput('');
    setTimeout(() => repondre(texte), 400);
  };

  if (!ouvert) {
    return (
      <button
        onClick={() => setOuvert(true)}
        className="fixed bottom-5 left-5 z-50 bg-[#C9A227] hover:bg-pink-700 text-black font-bold-5 py-3 rounded-full shadow-2xl shadow-yellow-500/50 border-black flex items-center gap-2"
      >
        💬Discuter avec SBL
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 left-5 z-50 w-[360px] max-w-[92vw] bg-white rounded-2xl shadow-2xl border overflow-hidden flex flex-col">
      <div className="bg-pink-600 text-white px-4 py-3 flex items-start justify-between">
        <div>
          <p className="font-bold">SBL Assistant</p>
          <p className="text-xs opacity-90">En ligne - Répond instantanément</p>
        </div>
        <button onClick={() => setOuvert(false)} className="text-xl leading-none">✕</button>
      </div>

      <div ref={scrollRef} className="h-[380px] overflow-y-auto p-4 space-y-3 bg-pink-50/50">
        {messages.map((m, i) => (
          <div key={i} className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line ${m.from === 'user' ? 'bg-pink-600 text-white ml-auto' : 'bg-white border mr-auto'}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex gap-2 p-3 border-t">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') envoyer(); }}
          placeholder="Écris ton message..."
          className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <button onClick={envoyer} className="bg-pink-600 hover:bg-pink-700 text-white px-4 rounded-full text-sm font-bold">
          Envoyer
        </button>
      </div>
    </div>
  );
}
