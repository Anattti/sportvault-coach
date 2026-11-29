import { createHash } from 'node:crypto';

/**
 * Neutraali sivu, jolle mobiilisovelluksen rekisteröitymisen vahvistuslinkki ohjaa.
 * Tavallinen HTML-vastaus ilman Supabase-asiakasta: sivu ei kirjaa ketään sisään
 * eikä koske selaimessa olevaan istuntoon. Skripti poistaa tunnisteet osoitteesta.
 */

const STYLE = `
:root{color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px;background:#000;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{width:100%;max-width:26rem;padding:32px 24px;border:1px solid #262626;border-radius:20px;background:#111;text-align:center}
.brand{margin:0 0 24px;color:#00ff41;font-weight:700}
h1{margin:0 0 12px;font-size:1.5rem;line-height:1.25}
p{margin:0;color:#b3b3b3;line-height:1.5}
`;

const SCRIPT = `
(function () {
  var hash = new URLSearchParams(location.hash.slice(1));
  var query = new URLSearchParams(location.search);
  var status = 'open';
  if (hash.get('error') || hash.get('error_code') || query.get('error') || query.get('error_code') || query.get('status') === 'error') {
    status = 'error';
  } else if ((hash.get('type') === 'signup' && hash.get('access_token')) || query.get('status') === 'confirmed') {
    status = 'confirmed';
  }
  history.replaceState(null, '', location.pathname + (status === 'open' ? '' : '?status=' + status));

  var texts = {
    fi: {
      confirmed: ['Sähköposti vahvistettu', 'Palaa SportVault-sovellukseen ja kirjaudu sisään. Voit sulkea tämän sivun.'],
      error: ['Linkki ei toiminut', 'Linkki on vanhentunut tai sitä on jo käytetty. Kokeile kirjautua SportVault-sovellukseen.'],
      open: ['Avaa SportVault-sovellus', 'Kirjaudu sisään sovelluksessa. Voit sulkea tämän sivun.']
    },
    en: {
      confirmed: ['Email confirmed', 'Go back to the SportVault app and sign in. You can close this page.'],
      error: ['The link did not work', 'The link has expired or has already been used. Try signing in to the SportVault app.'],
      open: ['Open the SportVault app', 'Sign in there. You can close this page.']
    }
  };
  var lang = /^fi\\b/i.test(navigator.language || '') ? 'fi' : 'en';
  var text = texts[lang][status];
  document.documentElement.lang = lang;
  document.title = text[0] + ' – SportVault';
  document.getElementById('title').textContent = text[0];
  document.getElementById('message').textContent = text[1];
})();
`;

const HTML = `<!doctype html>
<html lang="fi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>SportVault</title>
<style>${STYLE}</style>
</head>
<body>
<main>
<p class="brand">SportVault</p>
<h1 id="title">Avaa SportVault-sovellus</h1>
<p id="message">Kirjaudu sisään sovelluksessa. Voit sulkea tämän sivun.</p>
</main>
<script>${SCRIPT}</script>
</body>
</html>
`;

const sha256 = (text: string) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

const HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  // Vain sivun oma tyyli ja skripti; ei verkkopyyntöjä eikä upotusta muille sivuille.
  'Content-Security-Policy': [
    "default-src 'none'",
    `style-src ${sha256(STYLE)}`,
    `script-src ${sha256(SCRIPT)}`,
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; '),
};

export function GET() {
  return new Response(HTML, { headers: HEADERS });
}
