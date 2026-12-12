export default async function handler(req, res) {
  const { code } = req.query;
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = process.env.OAUTH_GITHUB_CLIENT_SECRET;
  const redirectUri = `https://${req.headers.host}/api/callback`;

  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: redirectUri }),
  });
  const data = await tokenRes.json();
  const token = data.access_token;

  res.setHeader('Content-Type', 'text/html');
  res.send(`<script>
    window.opener.postMessage('authorization:github:success:' + JSON.stringify({token: '${token}', provider: 'github'}), '*');
    window.close();
  </script>`);
}
