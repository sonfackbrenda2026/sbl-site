import { del } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  let id = req.query.id;
  if (!id) return res.status(400).json({ error: 'Pas de id' });

  // Si on recoit une URL complete, on garde juste la fin
  try { id = decodeURIComponent(id); } catch {}
 
  console.log('Delete demande:', id);

  try {
    await del(id);
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.log('Delete erreur:', e.message);
    return res.status(500).json({ error: e.message });
  }
}
