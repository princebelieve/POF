const express = require('express');
const Product = require('../models/Product');
const BlogPost = require('../models/BlogPost');
const Category = require('../models/Category');

const router = express.Router();
const xmlEscape = (value) => String(value).replace(/[<>&'\"]/g, (char) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '\"': '&quot;',
}[char]));

router.get('/', async (req, res) => {
  try {
    const protocol = req.headers['x-forwarded-proto'] || req.protocol;
    const baseUrl = (process.env.PUBLIC_SITE_URL || `${protocol}://${req.headers['x-forwarded-host'] || req.get('host')}`).replace(/\/$/, '');
    const [products, posts, categories] = await Promise.all([
      Product.find({}, { _id: 1, updatedAt: 1 }).lean(),
      BlogPost.find({ published: true }, { _id: 1, updatedAt: 1 }).lean(),
      Category.find({}, { name: 1 }).lean(),
    ]);
    const staticPaths = [
      '/', '/shop', '/about', '/blog', '/faq', '/contact', '/terms', '/privacy',
      '/returns-refunds', '/shipping', '/disclaimer',
      ...categories.map(({ name }) => `/category/${encodeURIComponent(name)}`),
    ];
    const urls = [
      ...staticPaths.map((path) => ({ loc: `${baseUrl}${path}` })),
      ...products.map((product) => ({ loc: `${baseUrl}/product/${encodeURIComponent(product._id)}`, updatedAt: product.updatedAt })),
      ...posts.map((post) => ({ loc: `${baseUrl}/blog/${encodeURIComponent(post._id)}`, updatedAt: post.updatedAt })),
    ];
    const entries = urls.map(({ loc, updatedAt }) => `  <url><loc>${xmlEscape(loc)}</loc>${updatedAt ? `<lastmod>${new Date(updatedAt).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`).join('\n');
    res.set('Content-Type', 'application/xml; charset=utf-8');
    res.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
    return res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`);
  } catch (error) {
    return res.status(500).type('text/plain').send(`Could not generate sitemap: ${error.message}`);
  }
});

module.exports = router;
