import { ArrowUpRight, Camera, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const socials = [
  { icon: MessageCircle, label: 'WhatsApp us', note: '+234 815 178 9156 · Direct order and customer support', href: 'https://wa.me/2348151789156' },
  { icon: Camera, label: 'Instagram', note: '@pofkiddieswear', href: 'https://www.instagram.com/pofkiddieswear?evlk=MTUwbmNzcHBnanF4eA==' },
  { icon: MessageCircle, label: 'WhatsApp community', note: 'Channel for new arrivals and collection updates', href: 'https://whatsapp.com/channel/0029Vb5hZ4IDZ4Lh8gKgSS1y' },
  { icon: null, label: 'Facebook', note: 'POF Kiddies Wear Collections', href: 'https://www.facebook.com/share/19tT6UYbGL/' },
  { icon: null, label: 'TikTok', note: '@pof_collections', href: 'https://www.tiktok.com/@pof_collections' },
];

export default function Contact() {
  return <main className="contact-page"><section className="contact-card">
    <img className="contact-logo" src="/pof-collections-logo.jpeg" alt="POF Collections" />
    <p className="kicker">WE’RE HERE TO HELP</p><h1>Let’s talk little looks.</h1>
    <p className="contact-intro">For order, delivery or returns help, message us directly on WhatsApp. Follow our social pages and WhatsApp community for collection updates.</p>
    <div className="contact-options">{socials.map(({ icon: Icon, label, note, href }) => <a className="contact-option" key={label} href={href} target="_blank" rel="noreferrer"><span className="contact-option-icon">{Icon ? <Icon size={21} aria-hidden="true" /> : <ArrowUpRight size={21} aria-hidden="true" />}</span><div><h2>{label}</h2><span>{note}</span></div><ArrowUpRight size={17} aria-hidden="true" /></a>)}</div>
    <div className="contact-actions"><span className="contact-button contact-button-secondary"><MapPin size={17} /> Benin City, Edo State, Nigeria</span><Link className="contact-button contact-button-primary" to="/shop"><ShoppingBag size={17} /> Browse the collection</Link></div>
    <p className="contact-site">Nationwide and international delivery enquiries welcome.</p>
  </section></main>;
}
