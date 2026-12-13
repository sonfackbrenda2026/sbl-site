import { list } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return res.status(200).json([]);

  try {
    const { blobs } = await list({ token, limit: 100 });
   
    // On ne garde QUE les images, pas les .json
    const images = blobs.filter(b =>
      b.pathname.match(/\.(jpg|jpeg|png|webp)$/i)
    );

    return res.status(200).json(images.map(b => ({
      url: b.url,
      name: b.pathname.split('/').pop(),
      created: b.uploadedAt
    })));
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
