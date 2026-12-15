/* global process */
const escapeXml = (value) => String(value).replace(/[<>&'"]/g, (char) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;',
}[char]));

function publicOrigin(request) {
  if (process.env.PUBLIC_SITE_URL) return process.env.PUBLIC_SITE_URL.replace(/\/$/, '');
  const host = request.headers['x-forwarded-host'] || request.headers.host || '';
  const protocol = request.headers['x-forwarded-proto'] || 'https';
  return host ? `${protocol}://${host}` : '';
}

export default async function sitemap(request, response) {
  const siteUrl = publicOrigin(request);
  const apiUrl = (process.env.SITEMAP_API_URL || process.env.VITE_API_URL || process.env.API_URL || '').replace(/\/$/, '');
  if (!siteUrl) return response.status(500).type('text/plain').send('The public site URL is not configured.');
  let products = [];
  let posts = [];

  if (apiUrl) {
    try {
      const [productResponse, postResponse] = await Promise.all([
        fetch(`${apiUrl}/api/products`),
        fetch(`${apiUrl}/api/blog`),
      ]);
      if (productResponse.ok) products = await productResponse.json();
      if (postResponse.ok) posts = await postResponse.json();
    } catch (error) {
      console.error('Could not fetch dynamic sitemap URLs', error);
    }
  }

  const staticPaths = [
    '/', '/shop', '/about', '/blog', '/faq', '/contact', '/terms', '/privacy',
    '/returns-refunds', '/shipping', '/disclaimer',
    ...['Two-piece sets', 'Denim sets', "Girls' styles", 'Everyday tops'].map((category) => `/category/${encodeURIComponent(category)}`),
  ];
  const urls = [
    ...staticPaths.map((path) => ({ loc: `${siteUrl}${path}` })),
    ...products.map((product) => ({ loc: `${siteUrl}/product/${encodeURIComponent(product._id || product.id)}`, updatedAt: product.updatedAt })),
    ...posts.map((post) => ({ loc: `${siteUrl}/blog/${encodeURIComponent(post._id)}`, updatedAt: post.updatedAt })),
  ];
  const entries = urls.map(({ loc, updatedAt }) => `  <url><loc>${escapeXml(loc)}</loc>${updatedAt ? `<lastmod>${new Date(updatedAt).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`).join('\n');

  response.setHeader('Content-Type', 'application/xml; charset=utf-8');
  response.setHeader('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
  return response.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`);
}
