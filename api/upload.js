import { put, list } from '@vercel/blob';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const { filename, title, price, category, type } = req.query;
    const safeName = (filename || 'fichier').replace(/[^a-zA-Z0-9._-]/g, '_');
    const blob = await put(`sbl/${Date.now()}-${safeName}`, req, { access: 'public' });

    let creations = [];
    try {
      const { blobs } = await list({ prefix: 'creations.json' });
      if (blobs.length > 0) {
        const r = await fetch(blobs[0].url);
        creations = await r.json();
      }
    } catch {}

    const nouvelle = {
      title: title || 'Nouvelle creation',
      price: price || '',
      category: category || 'Robe',
      type: type || 'image',
      image: blob.url,
      url: blob.url,
      id: Date.now().toString()
    };

    creations.unshift(nouvelle);
    await put('creations.json', JSON.stringify(creations), { access: 'public', contentType: 'application/json' });
    return res.status(200).json({ ok: true, ...nouvelle });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
