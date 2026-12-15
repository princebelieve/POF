import { ArrowRight, Heart, MapPin, PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductGrid from '../components/products/ProductGrid';

export default function Home() {
  const { products, categories } = useStore();
  const featured = products.slice(0, 8);
  const hero = products.find((item) => item.category === 'Two-piece sets') || products[0];
  return (
    <main className="home-page pof-home">
      <section className="pof-hero">
        <div className="pof-hero-copy"><p className="pof-kicker"><Sparkles size={15} /> POF COLLECTIONS · BENIN CITY</p><h1>Little looks.<br /><em>Big joy.</em></h1><p>Quality, stylish and affordable kidswear for all their growing-up days. Carefully chosen, easy to love.</p><div className="pof-hero-actions"><Link className="pof-button" to="/shop">Shop the collection <ArrowRight size={17} /></Link><Link className="pof-hero-secondary" to="/about">Get to know us</Link></div><div className="pof-hero-note"><span>✿</span><span>Picked with care<br /><b>for every little one</b></span></div></div>
        {hero && <Link to={`/product/${hero._id || hero.id}`} className="pof-hero-image"><img src={hero.image} alt={hero.name} /><span>THE LITTLE JOY EDIT <b>№ 01</b></span><i>MADE FOR<br />THEIR<br /><strong>MAGIC</strong></i></Link>}
        <div className="pof-hero-index"><b>01</b><span></span> COLLECTION NO. 01</div>
      </section>
      <section className="pof-promise-strip"><div><PackageCheck /><span>Quality kidswear<br /><b>chosen with care</b></span></div><div><span className="naira-mark">₦</span><span>Prices in naira<br /><b>easy to shop</b></span></div><div><MapPin /><span>From Benin City<br /><b>delivered nationwide</b></span></div><div><ShieldCheck /><span>Shopping with confidence<br /><b>friendly support</b></span></div></section>
      <section className="pof-shop-section page" id="shop"><div className="pof-section-title"><div><p className="pof-kicker">THE POF EDIT</p><h2>Good days, <em>well dressed.</em></h2><p>Little favourites at feel-good prices. Find their next “wear it again!”</p></div><Link to="/shop">VIEW ALL PIECES <ArrowRight size={16} /></Link></div>
        <nav className="pof-category-pills" aria-label="Shop by category">{categories.map((category) => <Link key={category} to={`/category/${encodeURIComponent(category)}`}>{category} <ArrowRight size={14} /></Link>)}</nav>
        {featured.length ? <ProductGrid items={featured} className="home-product-grid" /> : <p>Our collection is being prepared. Please check back soon.</p>}
      </section>
      <section className="pof-story-band"><div className="pof-story-seal"><span>POF</span><b>✿</b><small>FOR LITTLE ONES</small></div><div><p className="pof-kicker">A NOTE FROM FAITH</p><h2>Growing up should<br />feel <em>like them.</em></h2><p>Hi, I’m Faith Osas. At POF Collections, I pick stylish, quality pieces that let children feel like themselves—without stretching the family budget. Thanks for being part of our little community.</p><Link to="/about" className="pof-story-link">OUR STORY <ArrowRight size={16} /></Link></div><div className="pof-story-scribble">For their<br /><i>big little</i><br />moments ♡</div></section>
      <section className="pof-bottom-callout"><div><Heart /><p className="pof-kicker">NOTES FOR THE GROWING YEARS</p><h2>A little inspiration<br />for <em>big little days.</em></h2><p>Meet the pieces, moments and ideas behind the POF edit.</p></div><Link to="/blog" className="pof-button">Read the POF journal <ArrowRight size={17} /></Link></section>
    </main>
  );
}
