import { list, put, del } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { id } = req.query;
    const { blobs } = await list({ prefix: 'creations.json' });
    if (blobs.length === 0) return res.status(200).json({ ok: true });
    const r = await fetch(blobs[0].url);
    let creations = await r.json();
    const toDelete = creations.find(c => c.id === id || c.image === id);
    creations = creations.filter(c => c.id !== id && c.image !== id);
    await put('creations.json', JSON.stringify(creations), { access: 'public' });
    if (toDelete?.image) { try { await del(toDelete.image); } catch {} }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
