import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Heart, MapPin, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductGrid from '../components/products/ProductGrid';

const campaigns = [
  { image: '/assets/kidswear-campaign-boys-blue-set.webp', label: 'STYLE FOR EVERY LITTLE ONE', title: 'Little Styles.', emphasis: 'Big Smiles!', copy: 'Quality, stylish and affordable kidswear for boys and girls, from babyhood through age 14.' },
  { image: '/assets/kidswear-campaign-girls-pink-dress.webp', label: 'THE POF COLLECTION', title: 'Made for', emphasis: 'their magic.', copy: 'Find joyful outfits and accessories for everyday play, special days and all the moments in between.' },
  { image: '/assets/kidswear-campaign-denim-girl.webp', label: 'COMFORT MEETS PERSONALITY', title: 'Ready for', emphasis: 'every day.', copy: 'Thoughtfully selected kidswear with feel-good prices and friendly service from our Benin City store.' },
  { image: '/assets/kidswear-campaign-soft-essentials.webp', label: 'SHOP POF COLLECTIONS', title: 'Dress them cute.', emphasis: 'Spend less.', copy: 'Shop online from Nigeria or abroad. Nationwide and international delivery options are available.' },
];

function HeroCarousel() {
  const [active, setActive] = useState(0);
  const slide = campaigns[active];
  const changeSlide = (step) => setActive((current) => (current + step + campaigns.length) % campaigns.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % campaigns.length), 9000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="home-carousel pof-hero" aria-label="POF Collections highlights">
      <img key={slide.image} className="pof-hero-campaign-image" src={slide.image} alt="" aria-hidden="true" />
      <div className="pof-hero-copy-panel">
        <div key={active} className="pof-hero-copy home-hero-copy">
          <p className="pof-kicker"><Sparkles size={15} /> POF COLLECTIONS <span>·</span> BENIN CITY, NIGERIA</p>
          <p className="home-hero-brand">{slide.label}</p>
          <h1>{slide.title}<br /><em>{slide.emphasis}</em></h1>
          <p className="home-hero-description">{slide.copy}</p>
          <div className="pof-hero-actions">
            <Link className="home-hero-artwork-cta" to="/shop">Shop now <ArrowRight size={18} /></Link>
            <Link className="pof-hero-secondary" to="/about">Meet POF Collections</Link>
          </div>
          <div className="pof-hero-note"><span>✿</span><span>Chosen with care<br /><b>for growing-up days</b></span></div>
        </div>
      </div>
      <span className="pof-carousel-count"><b>0{active + 1}</b><i />0{campaigns.length}</span>
      <div className="home-hero-controls" aria-label="Campaign controls">
        <div className="home-hero-dots" role="group" aria-label="Choose a campaign">
          {campaigns.map((item, index) => <button key={item.image} type="button" className={index === active ? 'active' : ''} aria-label={`Show campaign ${index + 1}`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />)}
        </div>
        <button className="home-hero-arrow" type="button" aria-label="Previous campaign" onClick={() => changeSlide(-1)}><ArrowLeft size={19} /></button>
        <button className="home-hero-arrow next" type="button" aria-label="Next campaign" onClick={() => changeSlide(1)}><ArrowRight size={19} /></button>
      </div>
      <div className="home-hero-scroll"><ArrowDown size={15} /> SCROLL TO DISCOVER</div>
    </section>
  );
}

export default function Home() {
  const { products, categories } = useStore();
  const [activeCategory, setActiveCategory] = useState('All styles');
  const availableCategories = [...new Set([...categories, ...products.map((product) => product.category)].filter(Boolean))];
  const editorProducts = activeCategory === 'All styles' ? products.slice(0, 10) : products.filter((product) => product.category?.toLowerCase() === activeCategory.toLowerCase()).slice(0, 10);
  const categoryImages = ['/assets/kidswear-campaign-boys-blue-set.webp', '/assets/kidswear-campaign-soft-essentials.webp', '/assets/kidswear-campaign-denim-girl.webp', '/assets/kidswear-campaign-girls-pink-dress.webp'];

  return (
    <main className="home-page pof-home">
      <HeroCarousel />
      <section className="pof-promise-strip"><div><PackageCheck /><span>Quality &amp; affordable<br /><b>kidswear and accessories</b></span></div><div><span className="naira-mark">₦</span><span>Prices that feel good<br /><b>easy online shopping</b></span></div><div><MapPin /><span>Based in Benin City<br /><b>ships across Nigeria &amp; beyond</b></span></div><div><ShieldCheck /><span>Shopping with confidence<br /><b>friendly customer care</b></span></div></section>
      <div className="home-page-content pof-home-content">
        <section className="home-promo-pair pof-promo-pair home-campaign-tiles" aria-label="Shop the POF collections">
          {[
            { image: '/assets/kidswear-campaign-boys-blue-set.webp', title: 'For the boys', copy: 'Easy favourites for play and every day.', alt: 'A boy wearing a blue and white outfit' },
            { image: '/assets/kidswear-campaign-soft-essentials.webp', title: 'For every little one', copy: 'Styles for all children, from baby to 14.', alt: 'Children modelling everyday styles' },
            { image: '/assets/kidswear-campaign-denim-girl.webp', title: 'The denim edit', copy: 'Comfy classics with a little extra charm.', alt: 'A child wearing a denim outfit' },
          ].map((item) => <Link className="home-campaign-tile" key={item.title} to="/shop"><img src={item.image} alt={item.alt} /><span><small>THE POF EDIT</small><strong>{item.title}</strong><em>{item.copy}</em><b>SHOP THE COLLECTION <ArrowRight size={15} /></b></span></Link>)}
        </section>
        <section className="pof-shop-section home-products-section" id="shop">
          <div className="pof-section-title home-section-title"><div><p className="pof-kicker">QUALITY, STYLE &amp; AFFORDABILITY</p><h2>Good days, <em>well dressed.</em></h2><p>Beautiful styles and everyday favourites for boys and girls up to 14 years.</p></div><Link to="/shop">SHOP ALL STYLES <ArrowRight size={16} /></Link></div>
          <nav className="home-editor-tabs" aria-label="Filter featured styles">
            {['All styles', ...availableCategories].map((category) => <button type="button" key={category} className={activeCategory === category ? 'active' : ''} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </nav>
          {editorProducts.length ? <ProductGrid items={editorProducts} className="home-product-grid" /> : <p className="home-empty-state">New styles are on their way. Please check back soon.</p>}
        </section>
        <section className="home-categories-section pof-category-section">
          <div className="home-section-title"><div><span>FIND THEIR NEXT FAVOURITE</span><h2>Shop by collection.</h2></div><Link to="/shop">VIEW ALL STYLES <ArrowRight size={16} /></Link></div>
          <nav className="pof-category-tiles" aria-label="Browse kidswear collections">{availableCategories.map((category, index) => {
            const count = products.filter((product) => product.category?.toLowerCase() === category.toLowerCase()).length;
            return <Link key={category} to={`/category/${encodeURIComponent(category)}`}><img src={categoryImages[index % categoryImages.length]} alt="" /><span>{category}<small>{count} {count === 1 ? 'style' : 'styles'}</small></span><ArrowRight size={16} /></Link>;
          })}</nav>
        </section>
      </div>
      <section className="pof-story-band"><div className="pof-story-seal"><span>POF</span><b>✿</b><small>FOR LITTLE ONES</small></div><div><p className="pof-kicker">A NOTE FROM FAITH</p><h2>Growing up should<br />feel <em>like them.</em></h2><p>Hi, I’m Faith Osas. At POF Collections, I personally select stylish, quality clothes and accessories for boys and girls up to 14. We’re a retailer based in Benin City, making it easy to shop lovely styles at affordable prices, wherever you are.</p><Link to="/about" className="pof-story-link">OUR STORY <ArrowRight size={16} /></Link></div><div className="pof-story-scribble">For their<br /><i>big little</i><br />moments ♡</div></section>
      <section className="pof-bottom-callout"><div><Heart /><p className="pof-kicker">STYLE FOR ALL THE GROWING YEARS</p><h2>Dress them cute.<br /><em>Spend less. Smile more.</em></h2><p>Discover joyful kidswear, friendly service and delivery options in Nigeria and worldwide.</p></div><Link to="/shop" className="pof-button">Shop the collection <ArrowRight size={17} /></Link></section>
    </main>
  );
}
