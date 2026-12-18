import { createElement } from 'react';
import { ArrowRight, Heart, PackageCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const values=[
  {icon:Heart,title:'Every child deserves to feel good',text:'We believe great everyday style can be joyful, practical and affordable.'},
  {icon:Sparkles,title:'Chosen with care',text:'We bring together playful, stylish kidswear and accessories for growing personalities.'},
  {icon:PackageCheck,title:'Here to make shopping easier',text:'Friendly service and delivery options for families in Nigeria and beyond.'},
];

export default function About(){
  const { categories } = useStore();
  const ceoImage = '/assets/faith-osas-omoragbon-ceo.jpg';
  return <main className="about-page pof-about">
    <section className="about-intro">
      <p className="kicker">ABOUT POF COLLECTIONS</p>
      <h1>Quality, style &amp;<br /><span>everyday joy.</span></h1>
      <p className="about-intro-lead">For adorable looks. Awesome kids.</p>
      <p className="about-intro-copy">Based in Benin City, POF Collections is a wholesale and retail kidswear business offering clothing and accessories for everyday moments and special occasions. Browse styles for babies and children up to age 14, with delivery across Nigeria and selected international destinations.</p>
    </section>
    <section className="about-collection" id="founder-message"><div className="about-image-wrap pof-about-image"><img src={ceoImage} alt="Faith Osas Omaragbon, CEO and founder of POF Collections" /><span>FAITH OSAS OMARAGBON · CEO &amp; FOUNDER</span></div><div className="about-collection-copy"><p className="kicker">OUR STORY</p><h2>Founded by Faith Osas Omaragbon</h2><p>POF Collections was founded on a simple belief: every child should be able to look and feel their best without families having to overspend. Based in Benin City, we curate stylish, quality clothes and accessories for boys and girls up to age 14.</p><p>We bring together playful styles, affordable prices and thoughtful service, supporting families from browsing through delivery across Nigeria and beyond.</p><p>Thank you for choosing POF Collections. We appreciate your trust and look forward to helping you find lovely styles for every little one.</p><Link className="about-shop-link" to="/shop">SHOP THE COLLECTION <ArrowRight size={17} /></Link></div></section>
    <section className="about-belief"><p className="kicker">WHAT MATTERS TO US</p><h2>Little ones, big personalities.</h2><p>From playful everyday outfits to a little something special, we want each child to feel comfortable, confident and completely themselves.</p></section>
    <section className="about-values" aria-label="The POF Collections experience">{values.map(({icon:Icon,title,text})=><article key={title}>{createElement(Icon,{size:25,strokeWidth:1.6})}<h3>{title}</h3><p>{text}</p></article>)}</section>
    <section className="pof-about-categories"><p className="kicker">EXPLORE THE EDIT</p><h2>Made for growing-up days.</h2><nav>{categories.map(category=><Link key={category} to={`/category/${encodeURIComponent(category)}`}>{category}<ArrowRight size={16}/></Link>)}</nav></section>
    <section className="about-cta"><div><p className="kicker">POF COLLECTIONS · BENIN CITY</p><h2>Find their next favourite.</h2></div><Link to="/shop">SHOP THE COLLECTION <ArrowRight size={18} /></Link></section>
  </main>;
}
