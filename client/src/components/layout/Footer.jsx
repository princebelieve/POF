import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, Music2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useInstallApp } from './InstallApp';

export default function Footer() {
  const { install, installed } = useInstallApp();
  const { categories } = useStore();
  return (
    <footer className="store-footer">
      <div className="store-footer-grid">
        <section className="store-footer-brand">
          <Link to="/" aria-label="POF Collections home"><img src="/pof-collections-emblem.jpeg" alt="" /></Link>
          <p className="store-footer-brand-name">POF Collections</p>
          <p className="store-footer-tagline">Quality, style &amp; affordability for every little one.</p>
          <address><span>Benin City, Edo State, Nigeria</span><a href="tel:+2348151789156">Call Faith: +234 815 178 9156</a><a href="https://whatsapp.com/channel/0029Vb5hZ4IDZ4Lh8gKgSS1y" target="_blank" rel="noreferrer">Follow our WhatsApp channel</a></address>
          <h3>Information</h3>
          <nav className="store-footer-links">
            <Link to="/about">Our story</Link><Link to="/faq">Frequently asked questions</Link><Link to="/contact">Contact us</Link>
            <Link to="/terms">Terms &amp; conditions</Link><Link to="/privacy">Privacy notice</Link><Link to="/returns-refunds">Returns &amp; refunds</Link>
            <Link to="/shipping">Shipping policy</Link><Link to="/disclaimer">Disclaimer</Link><Link to="/blog">Little notes</Link>
          </nav>
          <button className="footer-install-button" type="button" onClick={install} disabled={installed}>{installed ? 'App installed' : 'Install app'}</button>
        </section>
        <details className="store-footer-group" open><summary>Shop by category</summary><nav>{categories.map((item) => <Link key={item} to={`/category/${encodeURIComponent(item)}`}>{item}</Link>)}</nav></details>
        <details className="store-footer-group" open><summary>Say hello</summary><nav>
          <div className="store-footer-socials" aria-label="POF Collections social media">
            <a href="https://www.instagram.com/pofkiddieswear?evlk=MTUwbmNzcHBnanF4eA==" target="_blank" rel="noreferrer" aria-label="POF Collections on Instagram" title="Instagram"><Instagram aria-hidden="true" /></a>
            <a href="https://www.facebook.com/share/19tT6UYbGL/" target="_blank" rel="noreferrer" aria-label="POF Collections on Facebook" title="Facebook"><Facebook aria-hidden="true" /></a>
            <a href="https://www.tiktok.com/@pof_collections" target="_blank" rel="noreferrer" aria-label="POF Collections on TikTok" title="TikTok"><Music2 aria-hidden="true" /></a>
            <a href="https://whatsapp.com/channel/0029Vb5hZ4IDZ4Lh8gKgSS1y" target="_blank" rel="noreferrer" aria-label="POF Collections WhatsApp channel" title="WhatsApp"><MessageCircle aria-hidden="true" /></a>
          </div>
        </nav></details>
        <div className="store-footer-group"><h3>POF Collections</h3><p>Registered business name<br />BN 7512301 · Active<br />Registered 21 May 2024</p><p>Nationwide delivery across Nigeria. International delivery enquiries welcome.</p></div>
      </div>
      <section className="footer-payment-methods" aria-label="Secure payment options available at checkout">
        <div className="footer-payment-copy"><strong>SECURE PAYMENTS</strong><span>Pay online in naira, powered by Paystack</span></div>
        <div className="payment-methods-powered"><span>POWERED BY</span><b>Paystack</b></div>
        <ul className="payment-method-logos" aria-label="Payment methods"><li>VISA</li><li>mastercard</li><li>Verve</li><li>Bank transfer</li></ul>
      </section>
      <div className="store-footer-bottom"><span>© {new Date().getFullYear()} POF Collections</span><span>Little looks. Big joy.</span><span>Benin City, Nigeria</span></div>
    </footer>
  );
}
