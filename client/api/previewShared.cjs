const escapeHtml = (value) => String(value ?? '').replace(/[&<>\"]/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;',
}[char]));

const publicImageUrl = (image, siteUrl) => image && /^https?:\/\//i.test(image)
  ? image
  : `${siteUrl}${image?.startsWith('/') ? image : `/${image || 'pof-collections-logo.jpeg'}`}`;

function setMeta(html, attribute, key, value) {
  const escaped = escapeHtml(value);
  const matcher = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/?\\s*>`, 'i');
  const tag = `<meta ${attribute}="${key}" content="${escaped}" />`;
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
}

function renderPreviewPage(template, { type, id, record, siteUrl }) {
  const base = String(siteUrl || '').replace(/\/$/, '');
  const isArticle = type === 'blog';
  const path = `/${isArticle ? 'blog' : 'product'}/${encodeURIComponent(id)}`;
  const title = `${record.title || record.name} | POF Collections${isArticle ? ' Journal' : ''}`;
  const description = String((isArticle ? record.excerpt || record.content : record.description) || `${record.name || record.title} from POF Collections.`).replace(/\s+/g, ' ').slice(0, 300);
  const image = publicImageUrl(record.image, base);
  const canonical = `${base}${path}`;
  const typeTag = isArticle ? 'article' : 'product';

  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', typeTag);
  html = setMeta(html, 'property', 'og:site_name', 'POF Collections');
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', record.title || record.name);
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>/i, '');
  html = html.replace('</head>', `  <link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`);

  const cover = `<img class="${isArticle ? 'blog-cover' : 'product-preview-image'}" src="${escapeHtml(image)}" alt="${escapeHtml(record.title || record.name)}" />`;
  const body = isArticle
    ? `<main class="page text-page blog-article"><article><header class="blog-article-hero"><p>LITTLE NOTES &middot; POF COLLECTIONS</p><h1>${escapeHtml(record.title)}</h1><span>${record.createdAt ? new Date(record.createdAt).toLocaleDateString('en-NG') : ''}</span></header>${record.image ? cover : ''}${record.excerpt ? `<p class="blog-excerpt">${escapeHtml(record.excerpt)}</p>` : ''}<div class="blog-body">${String(record.content || '').split(/\n\s*\n/).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div></article></main>`
    : `<main class="page product-detail"><div class="product-detail-image">${cover}</div><div><p class="kicker">${escapeHtml(record.category || 'Kidswear')}</p><h1>${escapeHtml(record.name)}</h1><strong>${Number(record.price) > 0 ? new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(Number(record.price)) : 'Price on request'}</strong><p>${escapeHtml(record.description || 'A POF Collections favourite.')}</p></div></main>`;
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

module.exports = { renderPreviewPage };
