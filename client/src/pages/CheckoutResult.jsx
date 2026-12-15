import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check, LoaderCircle, ShieldCheck } from 'lucide-react';
import { API } from '../data/catalog';
import { money } from '../utils/products';
import { useStore } from '../context/StoreContext';

export default function CheckoutResult({ success }) {
  const { setCart } = useStore();
  const [params] = useSearchParams();
  const reference = params.get('reference');
  const [result, setResult] = useState(success ? (reference ? 'checking' : 'unverified') : 'cancelled');
  const [details, setDetails] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!success || !reference) return undefined;
    let active = true;
    fetch(`${API}/api/payments/verify/${encodeURIComponent(reference)}`).then(async (response) => {
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'We could not verify this payment.');
      return data;
    }).then((data) => {
      if (!active) return;
      setDetails(data);
      setResult(data.status || 'pending');
    }).catch((error) => {
      if (!active) return;
      setMessage(error.message);
      setResult('unverified');
    });
    return () => { active = false; };
  }, [success, reference]);

  useEffect(() => {
    if (result === 'paid') {
      setCart([]);
      localStorage.removeItem('pof-cart');
    }
  }, [result, setCart]);

  const paid = result === 'paid';
  const failed = ['failed', 'cancelled'].includes(result);
  const address = details?.shippingAddress;
  const addressText = address ? [address.line1, address.line2, address.city, address.state, address.postalCode, address.country].filter(Boolean).join(', ') : '';
  const heading = paid ? 'Your order is confirmed' : failed ? 'Payment was not completed' : result === 'checking' ? 'Confirming your payment' : result === 'pending' ? 'Your payment is processing' : 'We could not confirm your payment';
  const description = paid
    ? 'Thank you for shopping with POF Collections. Paystack confirmed your payment and we will prepare your order.'
    : failed
      ? 'We could not confirm a successful payment. Your basket is saved so you can review it and try again.'
      : result === 'checking'
        ? 'We are checking the transaction securely with Paystack. This usually takes a moment.'
        : result === 'pending'
          ? 'The payment is still processing. Please keep your payment reference and check again shortly.'
          : 'We could not verify this payment. Please keep your reference and contact POF Collections before trying again.';

  return <main className={`page payment-result payment-result-${paid ? 'paid' : failed ? 'failed' : 'waiting'}`}>
    <section className="payment-result-card" aria-live="polite">
      <div className="payment-result-brand"><span className="payment-result-monogram">P</span><span>POF COLLECTIONS</span></div>
      <div className={`payment-result-icon ${paid ? 'is-paid' : failed ? 'is-failed' : ''}`}>
        {paid ? <Check size={31} /> : failed ? <AlertCircle size={29} /> : result === 'checking' ? <LoaderCircle className="button-spinner" size={29} /> : <ShieldCheck size={29} />}
      </div>
      <p className="kicker">{paid ? 'PAYMENT CONFIRMED' : failed ? 'PAYMENT NOT COMPLETED' : result === 'checking' ? 'SECURE PAYMENT CHECK' : 'PAYMENT UPDATE'}</p>
      <h1>{heading}</h1>
      <p className="payment-result-description">{description}</p>
      {details && <div className="payment-result-receipt">
        <div><span>Order reference</span><strong>{details.reference}</strong></div>
        {details.amountTotal != null && <div><span>Amount</span><strong>{money(details.amountTotal / 100)}</strong></div>}
        {details.deliveryMethod && <div><span>Delivery method</span><strong>{details.deliveryMethod}</strong></div>}
        {details.deliveryEstimate && <div><span>Delivery estimate</span><strong>{details.deliveryEstimate}</strong></div>}
        {details.customerEmail && <div><span>Customer email</span><strong>{details.customerEmail}</strong></div>}
        {addressText && <div><span>Delivering to</span><strong>{addressText}</strong></div>}
      </div>}
      {message && <p className="payment-result-message" role="status">{message}</p>}
      <div className="payment-result-actions">
        {paid ? <Link className="shop-now" to="/shop">CONTINUE SHOPPING <ArrowRight size={17} /></Link> : failed ? <Link className="shop-now" to="/checkout">RETURN TO CHECKOUT <ArrowRight size={17} /></Link> : <Link className="payment-result-secondary" to="/">RETURN TO HOME</Link>}
        {paid && <Link className="payment-result-secondary" to="/">BACK TO HOME</Link>}
        {failed && <Link className="payment-result-secondary" to="/shop">CONTINUE BROWSING</Link>}
      </div>
      <p className="payment-result-secure"><ShieldCheck size={15} /> Payment status verified securely with Paystack</p>
    </section>
  </main>;
}
