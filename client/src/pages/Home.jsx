import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Heart, MapPin, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductGrid from '../components/products/ProductGrid';
import { API, starter } from '../data/catalog';
import { imageOf, money, productId } from '../utils/products';

const modelCampaigns = [
  '/assets/kidswear-campaign-boys-blue-set.webp',
  '/assets/kidswear-campaign-girls-pink-dress.webp',
  '/assets/kidswear-campaign-denim-girl.webp',
];

function campaignFor(category, index) {
  const name = String(category || '').toLowerCase();
  if (/denim|jean/.test(name)) return modelCampaigns[2];
  if (/girl|dress|skirt/.test(name)) return modelCampaigns[1];
  if (/boy/.test(name)) return modelCampaigns[0];
  return modelCampaigns[index % modelCampaigns.length];
}

function SectionTitle({ eyebrow, title, to = '/shop', linkText = 'VIEW ALL STYLES' }) {
  return <div className="home-section-title"><div><span>{eyebrow}</span><h2>{title}</h2></div><Link to={to}>{linkText}<ArrowRight size={16} aria-hidden="true" /></Link></div>;
}

function HeroCarousel({ products, categories }) {
  const slides = useMemo(() => {
    const counts = products.reduce((result, product) => {
      const name = String(product.category || '').trim();
      if (name) result.set(name, (result.get(name) || 0) + 1);
      return result;
    }, new Map());
    const ranked = [...new Set([...categories, ...counts.keys()])]
      .map((category) => ({ category, count: counts.get(category) || 0 }))
      .filter(({ count }) => count > 0)
      .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category));
    const picked = [];
    ranked.forEach(({ category }, index) => {
      const image = campaignFor(category, index);
      if (!picked.some((slide) => slide.image === image)) picked.push({ category, image });
    });
    if (picked.length < 2) modelCampaigns.forEach((image, index) => {
      if (!picked.some((slide) => slide.image === image)) picked.push({ category: ranked[index]?.category || '', image });
    });
    return picked.slice(0, 3);
  }, [products, categories]);
  const [active, setActive] = useState(0);
  const safeIndex = slides.length ? active % slides.length : 0;
  const slide = slides[safeIndex];
  const changeSlide = (step) => setActive((current) => (current + step + slides.length) % slides.length);

  useEffect(() => {
    setActive((current) => slides.length ? current % slides.length : 0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 9000);
    return () => window.clearInterval(timer);
  }, [slides.length, safeIndex]);

  if (!slide) return null;
  const destination = slide.category ? `/category/${encodeURIComponent(slide.category)}` : '/shop';
  return (
    <section className="home-carousel pof-hero" aria-label="Featured POF collections">
      <picture className="pof-hero-campaign-picture" key={slide.image}>
        <source media="(max-width: 600px)" srcSet={slide.image.replace('.webp', '-mobile.webp')} />
        <img className="pof-hero-campaign-image" src={slide.image} alt="" aria-hidden="true" />
      </picture>
      <div key={`${safeIndex}-copy`} className="pof-hero-copy home-hero-copy">
        <p className="pof-kicker"><Sparkles size={15} /> POF COLLECTIONS <span>·</span> BENIN CITY, NIGERIA</p>
        <p className="home-hero-brand">{slide.category ? `SHOP ${slide.category.toUpperCase()}` : 'STYLE FOR EVERY LITTLE ONE'}</p>
        <h1>Little Styles.<br /><em>Big Smiles!</em></h1>
        <p className="home-hero-description">{['Quality kidswear for boys and girls, from babyhood through age 14. Nationwide and international delivery.', 'Comfortable everyday outfits and special occasion styles, chosen for growing kids.', 'Accessories and playful looks for little ones and big kids alike. Shop online from anywhere.'][safeIndex]}</p>
        <div className="pof-hero-actions">
          <Link className="home-hero-artwork-cta" to={destination}>Shop this collection <ArrowRight size={18} /></Link>
          <Link className="pof-hero-secondary" to="/shop">Explore all styles</Link>
        </div>
        <div className="pof-hero-note"><span>✿</span><span>Chosen with care<br /><b>for growing-up days</b></span></div>
      </div>
      <span className="pof-carousel-count"><b>0{safeIndex + 1}</b><i />0{slides.length}</span>
      <div className="home-hero-controls" aria-label="Hero slide controls">
        <div className="home-hero-dots" role="group" aria-label="Choose a featured collection">
          {slides.map((item, index) => <button key={item.image} type="button" className={index === safeIndex ? 'active' : ''} aria-label={`Show ${item.category || 'featured styles'}`} aria-current={index === safeIndex ? 'true' : undefined} onClick={() => setActive(index)} />)}
        </div>
        <button className="home-hero-arrow" type="button" aria-label="Previous collection" onClick={() => changeSlide(-1)}><ArrowLeft size={19} /></button>
        <button className="home-hero-arrow next" type="button" aria-label="Next collection" onClick={() => changeSlide(1)}><ArrowRight size={19} /></button>
      </div>
      <div className="home-hero-scroll"><ArrowDown size={15} /> SCROLL TO DISCOVER</div>
    </section>
  );
}

function FeaturePromos({ products }) {
  const items = products.length ? products : starter;
  const [firstIndex, setFirstIndex] = useState(0);
  const current = firstIndex % Math.max(items.length, 1);

  useEffect(() => {
    if (items.length < 2) return undefined;
    const lastPair = current >= items.length - 2;
    const timer = window.setTimeout(() => setFirstIndex(lastPair ? 0 : current + 1), lastPair ? 30000 : 20000);
    return () => window.clearTimeout(timer);
  }, [items.length, current]);

  if (!items.length) return null;
  const picks = items.length === 1 ? [items[0]] : [items[current], items[(current + 1) % items.length]];
  return <section className="home-promo-pair pof-promo-pair" aria-label="Featured styles">{picks.map((product, index) => <Link className={`home-product-promo pof-product-promo promo-${index + 1}`} to={`/product/${productId(product)}`} key={productId(product)}><img className="home-promo-image" src={imageOf(product)} alt={product.name} /><span className="home-product-promo-copy"><small>POF COLLECTIONS FAVOURITE</small><strong>{product.name}</strong><span>{product.category || 'Kidswear'} · {product.ageRange || 'For growing-up days'} · {money(product.price)}</span><b>SHOP THIS STYLE <ArrowRight size={16} aria-hidden="true" /></b></span></Link>)}</section>;
}

function BestSellingCategories({ products, categories }) {
  const categoryCards = useMemo(() => {
    const counts = products.reduce((result, product) => {
      const name = String(product.category || '').trim();
      if (name) result.set(name, (result.get(name) || 0) + 1);
      return result;
    }, new Map());
    return [...new Set([...categories, ...counts.keys()])]
      .map((name) => ({ name, count: counts.get(name) || 0 }))
      .filter(({ count }) => count > 0)
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 8);
  }, [products, categories]);

  if (!categoryCards.length) return null;
  return <section className="home-categories-section pof-category-section"><SectionTitle eyebrow="FIND THEIR NEXT FAVOURITE" title="Shop by collection." linkText="VIEW ALL STYLES" /><nav className="home-category-grid" aria-label="Browse available kidswear collections">{categoryCards.map(({ name, count }) => <Link to={`/category/${encodeURIComponent(name)}`} key={name}><span>{name}</span><small>{count} {count === 1 ? 'style' : 'styles'}</small><ArrowRight size={17} aria-hidden="true" /></Link>)}</nav></section>;
}

function EditorChoice({ products }) {
  const [tab, setTab] = useState('featured');
  const discounted = products.filter((product) => Number(product.originalPrice) > Number(product.price));
  const items = tab === 'featured' ? products.slice(0, 10) : discounted.slice(0, 10);
  return <section className="home-editors"><div className="home-editors-heading"><span>THE POF COLLECTIONS EDIT</span><h2>Styles &amp; Offers</h2><div className="home-editor-tabs" role="tablist" aria-label="Featured styles and offers"><button role="tab" aria-selected={tab === 'featured'} className={tab === 'featured' ? 'active' : ''} onClick={() => setTab('featured')}>FEATURED STYLES</button><button role="tab" aria-selected={tab === 'discounted'} className={tab === 'discounted' ? 'active' : ''} onClick={() => setTab('discounted')}>SPECIAL OFFERS</button></div></div>{items.length ? <ProductGrid items={items} className="home-product-grid" /> : <p className="home-empty-state">There are no special offers at the moment.</p>}</section>;
}

export default function Home() {
  const { products, categories } = useStore();
  const [bestsellers, setBestsellers] = useState([]);
  const [salesDataLoaded, setSalesDataLoaded] = useState(false);
  const variedProducts = useMemo(() => {
    const groups = [...new Set(products.map((product) => product.category || 'Other'))]
      .map((category) => products.filter((product) => (product.category || 'Other') === category));
    const mixed = [];
    for (let index = 0; index < Math.max(...groups.map((group) => group.length), 0); index += 1) {
      groups.forEach((group) => { if (group[index]) mixed.push(group[index]); });
    }
    return mixed;
  }, [products]);
  const newestProducts = useMemo(() => variedProducts.slice(0, 10), [variedProducts]);
  const bestsellersToShow = salesDataLoaded ? bestsellers : [];

  useEffect(() => {
    let active = true;
    fetch(`${API}/api/products/bestsellers?days=7`)
      .then((response) => response.ok ? response.json() : { products: [] })
      .then((data) => { if (active) setBestsellers(Array.isArray(data.products) ? data.products : []); })
      .catch(() => { if (active) setBestsellers([]); })
      .finally(() => { if (active) setSalesDataLoaded(true); });
    return () => { active = false; };
  }, []);

  return (
    <main className="home-page pof-home">
      <HeroCarousel products={products} categories={categories} />
      <section className="pof-promise-strip"><div><PackageCheck /><span>Quality &amp; affordable<br /><b>kidswear and accessories</b></span></div><div><span className="naira-mark">₦</span><span>Prices that feel good<br /><b>easy online shopping</b></span></div><div><MapPin /><span>Based in Benin City<br /><b>ships across Nigeria &amp; worldwide</b></span></div><div><ShieldCheck /><span>Shopping with confidence<br /><b>friendly customer care</b></span></div></section>
      <div className="home-page-content pof-home-content" id="home-content">
        <FeaturePromos products={variedProducts} />
        <section className="home-products-section"><SectionTitle eyebrow={bestsellersToShow.length ? 'MOST ORDERED IN THE LAST 7 DAYS' : 'FROM THE CURRENT COLLECTION'} title={bestsellersToShow.length ? 'Popular styles' : 'Discover the collection'} />{bestsellersToShow.length ? <ProductGrid items={bestsellersToShow.slice(0, 10)} className="home-product-grid" /> : <ProductGrid items={newestProducts} className="home-product-grid" />}</section>
        <BestSellingCategories products={products} categories={categories} />
        <section className="home-products-section home-new-arrivals"><SectionTitle eyebrow="JUST ADDED TO THE COLLECTION" title="New Arrivals" /><ProductGrid items={newestProducts.slice(0, 4)} className="home-product-grid" /></section>
        <EditorChoice products={variedProducts} />
      </div>
      <section className="pof-story-band"><div className="pof-story-seal"><span>POF</span><b>✿</b><small>FOR LITTLE ONES</small></div><div><p className="pof-kicker">A NOTE FROM FAITH</p><h2>Growing up should<br />feel <em>like them.</em></h2><p>Hi, I’m Faith Osas. At POF Collections, I personally select stylish, quality clothes and accessories for boys and girls up to 14. We’re a retailer based in Benin City, making it easy to shop lovely styles at affordable prices, wherever you are.</p><Link to="/about" className="pof-story-link">OUR STORY <ArrowRight size={16} /></Link></div><div className="pof-story-scribble">For their<br /><i>big little</i><br />moments ♡</div></section>
      <section className="pof-bottom-callout"><div><Heart /><p className="pof-kicker">STYLE FOR ALL THE GROWING YEARS</p><h2>Dress them cute.<br /><em>Spend less. Smile more.</em></h2><p>Discover joyful kidswear, friendly service and delivery options in Nigeria and worldwide.</p></div><Link to="/shop" className="pof-button">Shop the collection <ArrowRight size={17} /></Link></section>
    </main>
  );
}
