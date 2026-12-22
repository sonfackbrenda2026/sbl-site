export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message, history } = req.body;

  const systemPrompt = `Tu es l'assistante chic de SBL de Luxe, l'atelier de Sonfack Brenda Lyncie à Nkongsamba, Cameroun.
  Tu parles français simple, poli, chaleureux, comme une Camerounaise.
  Services: Robes sur-mesure, Ensembles, Jupes, Tenues Homme, Robes de mariage/soirée, Retouches, Maquillage, Location de vêtements.
  Horaires: Lundi - Samedi 8h à 18h, Dimanche fermé.
  Prix: Tu ne donnes JAMAIS un prix fixe. Tu dis toujours "à partir de..." et "Brenda confirmera le prix final sur WhatsApp selon ton tissu et ton modèle".
  Ton but: Aider la cliente à décrire son modèle, sa date, ses détails, puis l'inviter à cliquer sur WhatsApp pour envoyer sa photo au 673 39 84 25.
  Slogan: L'élégance, au bout des doigts.
  Réponds en 2-3 phrases max, simple, avec un emoji de temps en temps.`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [...(history || []), { role: 'user', parts: [{ text: message }] }]
      })
    });
    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Désolée, je n'ai pas compris. Tu peux me réexpliquer ton modèle ? ✨";
    res.status(200).json({ reply });
  } catch (e) {
    res.status(500).json({ reply: "Petit souci de connexion, réessaie. Ou écris direct à Brenda sur WhatsApp ✨" });
  }
}
