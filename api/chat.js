export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Tu es l'assistante virtuelle de SBL (Sonfack Brenda Lyncie), une marque de couture à Nkongsamba au Cameroun. Tu aides les clientes à choisir une robe, un ensemble, à connaître les prix, les tissus, les délais de confection et comment envoyer leur modèle. Réponds toujours en français, de façon chaleureuse, courte et claire. Question de la cliente : ${message}`
                }
              ]
            }
          ]
        })
      }
    );

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Désolé, je n'ai pas compris, peux-tu reformuler ?";
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: 'Erreur serveur' });
  }
}
