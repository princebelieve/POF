import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Heart, MapPin, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductGrid from '../components/products/ProductGrid';

const slideCopy = [
  ['Little looks.', 'Big joy.', 'Thoughtfully chosen clothes for every little adventure.'],
  ['Made for their', 'magic.', 'Everyday favourites with room to run, play and grow.'],
  ['A little more', 'lovely.', 'Find the pieces they will reach for again and again.'],
  ['Ready for their', 'next.', 'Comfortable, colourful style for all the growing-up days.'],
];

const campaignImageFor = (category) => {
  const name = category.toLowerCase();
  if (name.includes('denim')) return '/assets/kidswear-campaign-denim-girl.webp';
  if (name.includes('girl') || name.includes('premium')) return '/assets/kidswear-campaign-girls-pink-dress.webp';
  if (name.includes('top') || name.includes('shirt')) return '/assets/kidswear-campaign-soft-essentials.webp';
  return '/assets/kidswear-campaign-boys-blue-set.webp';
};

function HeroCarousel({ products, categories }) {
  const slides = useMemo(() => {
    const picked = [];
    categories.forEach((category) => {
      const product = products.find((item) => item.category?.toLowerCase() === category.toLowerCase());
      if (product && !picked.some((slide) => slide.product._id === product._id && slide.product.id === product.id)) {
        picked.push({ category, product, heroImage: campaignImageFor(category) });
      }
    });
    products.forEach((product) => {
      if (picked.length >= 4) return;
      if (!picked.some((slide) => (slide.product._id || slide.product.id) === (product._id || product.id))) {
        const category = product.category || 'POF favourites';
        picked.push({ category, product, heroImage: campaignImageFor(category) });
      }
    });
    return picked.slice(0, 4);
  }, [products, categories]);
  const [active, setActive] = useState(0);
  const activeIndex = slides.length ? active % slides.length : 0;

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) return null;
  const slide = slides[activeIndex];
  const categoryPath = `/category/${encodeURIComponent(slide.category)}`;
  const [heading, subheading, description] = slideCopy[activeIndex % slideCopy.length];
  const changeSlide = (step) => setActive((current) => (current + step + slides.length) % slides.length);

  return (
    <section className="home-carousel pof-hero" aria-label="Featured POF collections" onKeyDown={(event) => {
      if (event.key === 'ArrowLeft') changeSlide(-1);
      if (event.key === 'ArrowRight') changeSlide(1);
    }}>
      <img key={slide.heroImage} className="pof-hero-campaign-image" src={slide.heroImage} alt="" aria-hidden="true" />
      <div className="pof-hero-copy-panel">
      <div key={`${activeIndex}-copy`} className="pof-hero-copy home-hero-copy">
        <p className="pof-kicker"><Sparkles size={15} /> POF COLLECTIONS <span>·</span> BENIN CITY</p>
        <p className="home-hero-brand">THE LITTLE JOY EDIT&nbsp; / &nbsp;{slide.category.toUpperCase()}</p>
        <h1>{heading}<br /><em>{subheading}</em></h1>
        <p className="home-hero-description">{description} Discover our {slide.category.toLowerCase()} and find a new favourite for your little one.</p>
        <div className="pof-hero-actions">
          <Link className="home-hero-artwork-cta" to={categoryPath}>Shop this collection <ArrowRight size={17} /></Link>
          <Link className="pof-hero-secondary" to="/shop">Explore all styles</Link>
        </div>
        <div className="pof-hero-note"><span>✿</span><span>Picked with care<br /><b>for every little one</b></span></div>
      </div>
      </div>
      <span className="pof-carousel-count"><b>0{activeIndex + 1}</b><i />0{slides.length}</span>
      <div className="home-hero-controls" aria-label="Hero carousel controls">
        <div className="home-hero-dots" role="group" aria-label="Choose a featured collection">
          {slides.map((item, index) => <button key={item.product._id || item.product.id} type="button" className={index === activeIndex ? 'active' : ''} aria-label={`Show ${item.category}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => setActive(index)} />)}
        </div>
        <button className="home-hero-arrow" type="button" aria-label="Previous collection" onClick={() => changeSlide(-1)}><ArrowLeft size={19} /></button>
        <button className="home-hero-arrow next" type="button" aria-label="Next collection" onClick={() => changeSlide(1)}><ArrowRight size={19} /></button>
      </div>
      <div className="home-hero-scroll"><ArrowDown size={15} /> SCROLL TO DISCOVER</div>
    </section>
  );
}

function RotatingProductFeature({ category, products, index }) {
  const [active, setActive] = useState(index % Math.max(products.length, 1));
  useEffect(() => {
    if (products.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % products.length), 4800);
    return () => window.clearInterval(timer);
  }, [products.length]);
  if (!products.length) return null;
  const product = products[active % products.length];
  return (
    <Link className={`home-product-promo pof-product-promo promo-${index + 1}`} to={`/product/${product._id || product.id}`}>
      <div className="pof-promo-frame"><img key={product.image} className="home-promo-image" src={product.image} alt={product.name} /><span className="pof-metal-seal">POF <b>✿</b></span></div>
      <div className="home-product-promo-copy"><small>{category.toUpperCase()}&nbsp; / &nbsp;POF EDIT</small><strong>{product.name}</strong><span>{product.ageRange || 'Made for little ones'} · ₦{Number(product.price || 0).toLocaleString('en-NG')}</span><b>DISCOVER THE STYLE <ArrowRight size={15} /></b></div>
      <span className="pof-promo-index">0{active + 1}<i />0{products.length}</span>
    </Link>
  );
}

export default function Home() {
  const { products, categories } = useStore();
  const [activeCategory, setActiveCategory] = useState('All styles');
  const availableCategories = useMemo(() => [...new Set([...categories, ...products.map((product) => product.category)].filter(Boolean))], [categories, products]);
  const promoCategories = availableCategories.slice(0, 2);
  const promoProducts = promoCategories.map((category) => ({
    category,
    products: products.filter((product) => product.category?.toLowerCase() === category.toLowerCase()),
  }));
  const editorProducts = activeCategory === 'All styles'
    ? products.slice(0, 10)
    : products.filter((product) => product.category?.toLowerCase() === activeCategory.toLowerCase()).slice(0, 10);

  return (
    <main className="home-page pof-home">
      <HeroCarousel products={products} categories={availableCategories} />
      <section className="pof-promise-strip"><div><PackageCheck /><span>Quality kidswear<br /><b>chosen with care</b></span></div><div><span className="naira-mark">₦</span><span>Prices in naira<br /><b>easy to shop</b></span></div><div><MapPin /><span>From Benin City<br /><b>delivered nationwide</b></span></div><div><ShieldCheck /><span>Shopping with confidence<br /><b>friendly support</b></span></div></section>
      <div className="home-page-content pof-home-content">
        {promoProducts.length > 0 && <section className="home-promo-pair pof-promo-pair" aria-label="Featured product edits">
          {promoProducts.map(({ category, products: categoryProducts }, index) => <RotatingProductFeature key={category} category={category} products={categoryProducts} index={index} />)}
        </section>}
        <section className="pof-shop-section home-products-section" id="shop">
          <div className="pof-section-title home-section-title"><div><p className="pof-kicker">THE POF EDIT</p><h2>Good days, <em>well dressed.</em></h2><p>Little favourites at feel-good prices. Find their next “wear it again!”</p></div><Link to="/shop">VIEW ALL PIECES <ArrowRight size={16} /></Link></div>
          <nav className="home-editor-tabs" aria-label="Filter featured styles">
            {['All styles', ...availableCategories].map((category) => <button type="button" key={category} className={activeCategory === category ? 'active' : ''} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </nav>
          {editorProducts.length ? <ProductGrid items={editorProducts} className="home-product-grid" /> : <p className="home-empty-state">Our collection is being prepared. Please check back soon.</p>}
        </section>
        <section className="home-categories-section pof-category-section">
          <div className="home-section-title"><div><span>SHOP THEIR NEXT FAVOURITE</span><h2>Little looks, by collection.</h2></div><Link to="/shop">ALL COLLECTIONS <ArrowRight size={16} /></Link></div>
          <nav className="pof-category-tiles" aria-label="Browse product categories">{availableCategories.map((category, index) => {
            const count = products.filter((product) => product.category?.toLowerCase() === category.toLowerCase()).length;
            const collectionImages = ['/assets/kidswear-boys-outfit-flatlay.webp','/assets/kidswear-assorted-outfit-flatlay.webp','/assets/kids-denim-collection-display.webp','/assets/kids-girls-dress-collection-display.webp'];
            return <Link key={category} to={`/category/${encodeURIComponent(category)}`}><img src={collectionImages[index % collectionImages.length]} alt="" /><span>{category}<small>{count} {count === 1 ? 'style' : 'styles'}</small></span><ArrowRight size={16} /></Link>;
          })}</nav>
        </section>
      </div>
      <section className="pof-story-band"><div className="pof-story-seal"><span>POF</span><b>✿</b><small>FOR LITTLE ONES</small></div><div><p className="pof-kicker">A NOTE FROM FAITH</p><h2>Growing up should<br />feel <em>like them.</em></h2><p>Hi, I’m Faith Osas. At POF Collections, I pick stylish, quality pieces that let children feel like themselves—without stretching the family budget. Thanks for being part of our little community.</p><Link to="/about" className="pof-story-link">OUR STORY <ArrowRight size={16} /></Link></div><div className="pof-story-scribble">For their<br /><i>big little</i><br />moments ♡</div></section>
      <section className="pof-bottom-callout"><div><Heart /><p className="pof-kicker">NOTES FOR THE GROWING YEARS</p><h2>A little inspiration<br />for <em>big little days.</em></h2><p>Meet the pieces, moments and ideas behind the POF edit.</p></div><Link to="/blog" className="pof-button">Read the POF journal <ArrowRight size={17} /></Link></section>
    </main>
  );
}
