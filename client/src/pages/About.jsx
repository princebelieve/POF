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
  const { categories, products } = useStore();
  const featuredImage = products[0]?.image || '/pof-collections-logo.jpeg';
  return <main className="about-page pof-about">
    <section className="about-intro"><p className="kicker">ABOUT POF COLLECTIONS</p><h1>Quality, style &amp;<br /><span>everyday joy.</span></h1><p className="about-intro-lead">For adorable looks. Awesome kids.</p><p className="about-intro-copy">POF Collections is a kidswear and accessories business based in Benin City, Edo State. We help families find quality, stylish and affordable pieces for all the small and big moments of childhood.</p></section>
    <section className="about-collection"><div className="about-image-wrap pof-about-image"><img src={featuredImage} alt="A child wearing a colourful two-piece POF style" /><span>POF COLLECTIONS · MADE FOR THEIR EVERYDAY MAGIC</span></div><div className="about-collection-copy"><p className="kicker">MEET THE FOUNDER</p><h2>Hi, I’m Faith Osas.</h2><p>I started POF Collections with a simple belief: children should be able to look adorable without families having to overspend. We work to bring you quality pieces at kind prices, with thoughtful service from browsing to delivery.</p><p>Thank you for choosing POF, and for trusting and believing in our brand. We’re glad to have you here.</p><Link className="about-shop-link" to="/shop">SHOP THE COLLECTION <ArrowRight size={17} /></Link></div></section>
    <section className="about-belief"><p className="kicker">WHAT MATTERS TO US</p><h2>Little ones, big personalities.</h2><p>From playful everyday outfits to a little something special, we want each child to feel comfortable, confident and completely themselves.</p></section>
    <section className="about-values" aria-label="The POF Collections experience">{values.map(({icon:Icon,title,text})=><article key={title}>{createElement(Icon,{size:25,strokeWidth:1.6})}<h3>{title}</h3><p>{text}</p></article>)}</section>
    <section className="pof-about-categories"><p className="kicker">EXPLORE THE EDIT</p><h2>Made for growing-up days.</h2><nav>{categories.map(category=><Link key={category} to={`/category/${encodeURIComponent(category)}`}>{category}<ArrowRight size={16}/></Link>)}</nav></section>
    <section className="about-cta"><div><p className="kicker">POF COLLECTIONS · BENIN CITY</p><h2>Find their next favourite.</h2></div><Link to="/shop">SHOP THE COLLECTION <ArrowRight size={18} /></Link></section>
  </main>;
}
