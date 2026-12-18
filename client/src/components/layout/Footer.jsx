import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaCcVisa, FaCcMastercard } from 'react-icons/fa';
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
          <address><span>Benin City, Edo State, Nigeria</span><a href="https://wa.me/2348151789156" target="_blank" rel="noreferrer">WhatsApp us: +234 815 178 9156</a><a href="https://whatsapp.com/channel/0029Vb5hZ4IDZ4Lh8gKgSS1y" target="_blank" rel="noreferrer">Join our WhatsApp community</a></address>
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
            <a href="https://www.instagram.com/pofkiddieswear?evlk=MTUwbmNzcHBnanF4eA==" target="_blank" rel="noreferrer" aria-label="POF Collections on Instagram" title="Instagram"><FaInstagram aria-hidden="true" /></a>
            <a href="https://www.facebook.com/share/19tT6UYbGL/" target="_blank" rel="noreferrer" aria-label="POF Collections on Facebook" title="Facebook"><FaFacebookF aria-hidden="true" /></a>
            <a href="https://www.tiktok.com/@pof_collections" target="_blank" rel="noreferrer" aria-label="POF Collections on TikTok" title="TikTok"><FaTiktok aria-hidden="true" /></a>
            <a href="https://whatsapp.com/channel/0029Vb5hZ4IDZ4Lh8gKgSS1y" target="_blank" rel="noreferrer" aria-label="POF Collections WhatsApp community updates" title="WhatsApp community"><FaWhatsapp aria-hidden="true" /></a>
          </div>
        </nav></details>
        <div className="store-footer-group"><h3>POF Collections</h3><p>Registered business name<br />BN 7512301 · Active<br />Registered 21 May 2024</p><p>Nationwide delivery across Nigeria. International delivery enquiries welcome.</p></div>
      </div>
      <section className="footer-payment-methods" aria-label="Secure payment options available at checkout">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 4.5 5.4v5.8c0 4.8 3.1 8.6 7.5 10.3 4.4-1.7 7.5-5.5 7.5-10.3V5.4L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="m9 12 2 2 4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div className="footer-payment-copy"><strong>SECURE PAYMENTS</strong><span>Pay online securely with Paystack</span></div>
        <ul className="payment-method-logos" aria-label="Accepted payment methods">
          <li className="payment-logo-visa" aria-label="Visa"><FaCcVisa aria-hidden="true" /></li>
          <li className="payment-logo-mastercard" aria-label="Mastercard"><FaCcMastercard aria-hidden="true" /></li>
          <li className="payment-logo-verve" aria-label="Verve"><span aria-hidden="true">VERVE</span></li>
          <li className="payment-logo-bank" aria-label="Bank transfer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18L12 4 3 9Zm2 2v6m4-6v6m6-6v6m4-6v6M3 20h18M2 18h20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Bank transfer</span></li>
        </ul>
      </section>
      <div className="store-footer-bottom"><span>© {new Date().getFullYear()} POF Collections</span><span>Little looks. Big joy.</span><span>Benin City, Nigeria</span></div>
    </footer>
  );
}
