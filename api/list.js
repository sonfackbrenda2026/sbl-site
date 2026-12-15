import { list } from '@vercel/blob';

export default async function handler(req, res) {
  try {
    // 1. Essaie creations.json (titre, prix, type video)
    const { blobs: jsonBlobs } = await list({ prefix: 'creations.json' });
    if (jsonBlobs.length > 0) {
      const r = await fetch(jsonBlobs[0].url + '?t=' + Date.now());
      const data = await r.json();
      if (Array.isArray(data) && data.length > 0) {
        return res.status(200).json(data);
      }
    }

    // 2. Fallback : si creations.json est vide, liste tous les fichiers
    const { blobs } = await list({ limit: 100 });
    const files = blobs
      .filter((b) => !b.pathname.endsWith('.json'))
      .map((b) => {
        const low = b.url.toLowerCase().split('?')[0];
        const isVideo = low.endsWith('.mp4') || low.endsWith('.mov') || low.endsWith('.webm');
        return {
          id: b.url,
          title: 'Nouvelle creation',
          price: '',
          category: 'Robe',
          type: isVideo ? 'video' : 'image',
          image: b.url,
          url: b.url,
        };
      });
    return res.status(200).json(files);
  } catch (e) {
    return res.status(200).json([]);
  }
}
