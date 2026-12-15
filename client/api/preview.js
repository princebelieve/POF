/* global process */
import previewShared from './previewShared.cjs';

const { renderPreviewPage } = previewShared;

function publicOrigin(request) {
  if (process.env.PUBLIC_SITE_URL) return process.env.PUBLIC_SITE_URL.replace(/\/$/, '');
  const host = request.headers['x-forwarded-host'] || request.headers.host || '';
  const protocol = request.headers['x-forwarded-proto'] || 'https';
  return host ? `${protocol}://${host}` : '';
}

export default async function preview(request, response) {
  const type = request.query.type;
  const id = request.query.id;
  const apiUrl = (process.env.VITE_API_URL || process.env.API_URL || '').replace(/\/$/, '');
  const siteUrl = publicOrigin(request);
  if (!apiUrl || !siteUrl || !['product', 'blog'].includes(type) || !id) {
    response.status(500).type('text/plain').send('Product and article previews need API_URL and a public site URL.');
    return;
  }

  try {
    const apiPath = type === 'blog' ? '/api/blog/' : '/api/products/';
    const recordResponse = await fetch(`${apiUrl}${apiPath}${encodeURIComponent(id)}`);
    if (!recordResponse.ok) {
      response.status(recordResponse.status === 404 ? 404 : 502).type('text/plain').send('This page is unavailable.');
      return;
    }
    const record = await recordResponse.json();
    const shellResponse = await fetch(`${siteUrl}/index.html`);
    if (!shellResponse.ok) throw new Error('Could not load the site shell');
    const template = await shellResponse.text();
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    response.status(200).send(renderPreviewPage(template, { type, id, record, siteUrl }));
  } catch (error) {
    console.error('Could not render page preview', error);
    response.status(502).type('text/plain').send('Could not load this page.');
  }
}
