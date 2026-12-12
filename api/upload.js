import { put, list } from '@vercel/blob';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const { filename, title, price } = req.query;
    const blob = await put(`sbl/${Date.now()}-${filename}`, req, { access: 'public' });
    let creations = [];
    try {
      const { blobs } = await list({ prefix: 'creations.json' });
      if (blobs.length > 0) {
        const r = await fetch(blobs[0].url);
        creations = await r.json();
      }
    } catch {}
    creations.unshift({ title, price, category: 'Robe', image: blob.url, id: Date.now().toString() });
    await put('creations.json', JSON.stringify(creations), { access: 'public' });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
