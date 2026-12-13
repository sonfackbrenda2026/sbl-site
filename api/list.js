import { list } from '@vercel/blob';

export default async function handler(req, res) {
  // Pour ne jamais avoir de cache qui montre []
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return res.status(200).json([]);
  }

  try {
    const { blobs } = await list({ token, limit: 100 });
    return res.status(200).json(blobs.map(b => ({
      url: b.url,
      name: b.pathname,
      created: b.uploadedAt
    })));
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
