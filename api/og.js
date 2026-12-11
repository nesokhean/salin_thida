const SITE_URL = 'https://salinthida.vercel.app';
const IMAGE_URL = `${SITE_URL}/og-image.jpg`;
const TITLE = 'SALIN & THIDA | Khmer Wedding Invitation';
const DESCRIPTION =
  "Join Run Salin and Thuok Thida for their wedding celebrations on January 17–18, 2027. Main reception: Monday, January 18, 2027 at 4:00 PM at the Bride's Residence, Kakoh Village, Tambae Commune, Tambae District, Tboung Khmum Province, Cambodia.";

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const cleanGuestName = (value = '') =>
  String(value)
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 100);

const normalizePath = (raw = '/') => {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const safe = typeof value === 'string' && value.startsWith('/') ? value : `/${value || ''}`;
  return safe.replace(/\/{2,}/g, '/').split('?')[0].split('#')[0] || '/';
};

export const config = { runtime: 'edge' };

export default function handler(req) {
  const requestUrl = new URL(req.url || '/', SITE_URL);
  const targetPath = normalizePath(requestUrl.searchParams.get('path') || '/');
  const guestName = cleanGuestName(requestUrl.searchParams.get('to') || '');
  const pageTitle = guestName ? `Invitation for ${guestName} | SALIN & THIDA` : TITLE;
  const pageDescription = guestName
    ? `Dear ${guestName}, you are warmly invited to the wedding of Run Salin and Thuok Thida on January 17–18, 2027.`
    : DESCRIPTION;
  const canonicalUrl = new URL(targetPath, SITE_URL);
  const passthrough = new URL(requestUrl.searchParams);
  passthrough.delete('path');
  passthrough.forEach((value, key) => canonicalUrl.searchParams.append(key, value));

  const canonical = canonicalUrl.toString();
  const html = `<!doctype html>
<html lang="km">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(pageDescription)}" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="SALIN &amp; THIDA" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(pageDescription)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${IMAGE_URL}" />
    <meta property="og:image:secure_url" content="${IMAGE_URL}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="853" />
    <meta property="og:image:height" content="1280" />
    <meta property="og:image:alt" content="SALIN &amp; THIDA Khmer wedding invitation" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(pageDescription)}" />
    <meta name="twitter:image" content="${IMAGE_URL}" />
  </head>
  <body>
    <p><a href="${escapeHtml(canonical)}">Open invitation</a></p>
  </body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
