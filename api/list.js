import { list } from '@vercel/blob';

export default async function handler(req, res) {
  try {
    const { blobs } = await list({ prefix: 'creations.json' });
    if (blobs.length === 0) return res.status(200).json([]);
    const r = await fetch(blobs[0].url);
    const data = await r.json();
    return res.status(200).json(Array.isArray(data) ? data : []);
  } catch (e) {
    return res.status(200).json([]);
  }
}
