import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, LoaderCircle, LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';
import PasswordInput from '../components/PasswordInput';
import { API } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { money } from '../utils/products';
import '../styles/shippingMethods.css';

const methodsForZone = (zone) => Array.isArray(zone?.methods) && zone.methods.length
  ? zone.methods
  : [{ id: 'standard', name: 'Standard delivery', fee: Number(zone?.fee) || 0, deliveryEstimate: zone?.deliveryEstimate || '' }];

export default function Checkout() {
  const { cart } = useStore();
  const [shippingZones, setShippingZones] = useState([]);
  const [shippingCountry, setShippingCountry] = useState('');
  const [shippingMethodId, setShippingMethodId] = useState('');
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '', address: '', address2: '', city: '', state: '', postcode: '' });
  const [whatsappOrderCopy, setWhatsappOrderCopy] = useState(false);
  const [account, setAccount] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [authNotice, setAuthNotice] = useState('');
  const [login, setLogin] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState('');
  const [shippingError, setShippingError] = useState('');
  const [shippingLoading, setShippingLoading] = useState(true);
  const [loginMessage, setLoginMessage] = useState('');
  const subtotal = cart.reduce((sum, row) => sum + Number(row.product?.price || 0) * row.qty, 0);
  const missingPrice = cart.some((row) => !(Number(row.product?.price) > 0));
  const destinations = useMemo(() => shippingZones.flatMap((zone) => zone.countries.map((code) => ({ code, zone }))), [shippingZones]);
  const selectedDestination = destinations.find(({ code }) => code === shippingCountry);
  const availableShippingMethods = useMemo(() => methodsForZone(selectedDestination?.zone), [selectedDestination]);
  const selectedShippingMethod = availableShippingMethods.find((method) => method.id === shippingMethodId) || availableShippingMethods[0];
  const delivery = Number(selectedShippingMethod?.fee || 0);

  useEffect(() => {
    if (!availableShippingMethods.some((method) => method.id === shippingMethodId)) {
      setShippingMethodId(availableShippingMethods[0]?.id || '');
    }
  }, [availableShippingMethods, shippingMethodId]);

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem('pof-token');
    const verifySession = token
      ? fetch(`${API}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
          .then(async (response) => {
            if (response.status === 401) {
              localStorage.removeItem('pof-token');
              localStorage.removeItem('pof-role');
              window.dispatchEvent(new Event('pof-auth-changed'));
              return null;
            }
            if (!response.ok) {
              if (active) setAuthNotice('We could not verify your saved sign-in. You can still check out as a guest, or sign in again.');
              return null;
            }
            return response.json();
          })
          .then((user) => {
            if (!active || !user) return;
            setAccount(user);
            setCustomer((current) => ({ ...current, name: user.name || '', email: user.email || '' }));
            localStorage.setItem('pof-role', user.role || 'user');
            window.dispatchEvent(new Event('pof-auth-changed'));
          })
          .catch(() => {
            if (active) setAuthNotice('We could not verify your saved sign-in. You can still check out as a guest, or sign in again.');
          })
          .finally(() => { if (active) setAuthChecked(true); })
      : Promise.resolve().then(() => { if (active) setAuthChecked(true); });
    const loadSettings = fetch(`${API}/api/settings`)
      .then(async (response) => {
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('Delivery options are temporarily unavailable. Please refresh the page or contact POF Collections.');
        }
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || `Delivery options could not be loaded (${response.status}).`);
        return data;
      })
      .then((data) => {
        if (!active) return;
        const zones = Array.isArray(data?.shippingZones) && data.shippingZones.length
          ? data.shippingZones
          : [{ name: 'Nigeria', countries: ['NG'], fee: Number(data?.deliveryFee) || 0 }];
        const validZones = zones.filter((zone) => Array.isArray(zone.countries) && zone.countries.length);
        if (!validZones.length) throw new Error('No shipping countries are configured. Please contact the store.');
        setShippingZones(validZones);
        const countries = validZones.flatMap((zone) => zone.countries);
        setShippingCountry((current) => countries.includes(current) ? current : countries.includes('NG') ? 'NG' : countries[0] || '');
        setShippingError('');
      })
      .catch((settingsError) => {
        if (active) setShippingError(settingsError.message || 'Shipping destinations are temporarily unavailable.');
      })
      .finally(() => { if (active) setShippingLoading(false); });
    Promise.allSettled([verifySession, loadSettings]);
    return () => { active = false; };
  }, []);

  async function signIn(event) {
    event.preventDefault();
    setSigningIn(true);
    setLoginMessage('');
    try {
      const response = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(login),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'We could not sign you in. Please try again.');
      localStorage.setItem('pof-token', data.token);
      localStorage.setItem('pof-role', data.role);
      setCustomer((current) => ({ ...current, name: data.name || '', email: data.email || login.email }));
      setAccount({ name: data.name || '', email: data.email || login.email, role: data.role });
      setLoginMessage(`Signed in as ${data.email || login.email}. Your email is ready for checkout.`);
      window.dispatchEvent(new Event('pof-auth-changed'));
    } catch (signInError) {
      setLoginMessage(signInError.message);
    } finally {
      setSigningIn(false);
    }
  }

  async function startPayment() {
    if (missingPrice || busy) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch(`${API}/api/payments/create-cart-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map(({ id, qty }) => ({ id, qty })),
          customer,
          whatsappOrderCopy,
          shippingCountry,
          shippingMethodId: selectedShippingMethod?.id,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || result.error || 'Checkout is unavailable. Please try again.');
      if (result.url) {
        window.location.assign(result.url);
        return;
      } else {
        throw new Error('Secure checkout could not be started. Please try again.');
      }
    } catch (checkoutError) {
      setError(checkoutError.message);
    } finally {
      setBusy(false);
    }
  }

  if (!cart.length) return <main className="page checkout-page"><h1>Checkout</h1><p>Your cart is empty.</p><Link className="shop-now" to="/shop">RETURN TO SHOP</Link></main>;

  return (
    <main className="page checkout-page">
      <p className="kicker">SECURE CHECKOUT</p>
      <h1>Checkout</h1>
      <p className="checkout-secure-note">Secure payment in naira via Paystack. Your card details are entered on Paystack.</p>
      <div className="checkout-layout">
        <section className="checkout-main" aria-label="Checkout and payment">
          <>
              {account ? <p className="checkout-signed-in" role="status">Signed in as <strong>{account.email}</strong>.</p> : <>
              {!authChecked ? <p className="checkout-auth-status">Checking your account…</p> : <details className="checkout-disclosure checkout-signin">
                <summary>Already have an account? <strong>Sign in (optional)</strong><ChevronDown size={19} /></summary>
                <form className="checkout-signin-form" onSubmit={signIn}>
                  <label>Email address<input type="email" autoComplete="email" required value={login.email} onChange={(event) => setLogin({ ...login, email: event.target.value })} /></label>
                  <label>Password<PasswordInput autoComplete="current-password" required value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /></label>
                  <button className="checkout-signin-submit" disabled={signingIn}>{signingIn ? <><LoaderCircle className="button-spinner" size={17} /> SIGNING IN...</> : 'SIGN IN'}</button>
                  {loginMessage && <p className={loginMessage.startsWith('Signed in') ? 'checkout-inline-success' : 'checkout-inline-error'} role="status">{loginMessage}</p>}
                </form>
                <p className="checkout-account-link"><Link to="/sign-in?returnTo=%2Fcheckout">Sign in</Link> or <Link to="/sign-up?returnTo=%2Fcheckout">Create an account</Link></p>
              </details>}
              {authNotice && <p className="checkout-country-status" role="status">{authNotice}</p>}
              </>}

              {missingPrice && <p className="checkout-price-note">An item in your basket needs a price before online payment can continue. Please contact us or check back shortly.</p>}
              <div className="checkout-address-form">
                <h2>Delivery details</h2>
                <label>Full name<input required autoComplete="name" value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} /></label>
                <div className="checkout-address-row">
                  <label>Email address<input type="email" required autoComplete="email" value={customer.email} onChange={(event) => setCustomer({ ...customer, email: event.target.value })} /></label>
                  <label>Phone number<input type="tel" required autoComplete="tel" value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} placeholder="080…" /></label>
                </div>
                <label>Street address<input required autoComplete="street-address" value={customer.address} onChange={(event) => setCustomer({ ...customer, address: event.target.value })} /></label>
                <label>Address line 2 (optional)<input autoComplete="address-line2" value={customer.address2} onChange={(event) => setCustomer({ ...customer, address2: event.target.value })} placeholder="Area, estate or landmark" /></label>
                <div className="checkout-address-row">
                  <label>City or town<input required autoComplete="address-level2" value={customer.city} onChange={(event) => setCustomer({ ...customer, city: event.target.value })} /></label>
                  <label>State<input required autoComplete="address-level1" value={customer.state} onChange={(event) => setCustomer({ ...customer, state: event.target.value })} /></label>
                </div>
                <label>Postcode (optional)<input autoComplete="postal-code" value={customer.postcode} onChange={(event) => setCustomer({ ...customer, postcode: event.target.value })} /></label>
              </div>
              <label className="checkout-country">Delivery country<select required disabled={shippingLoading || Boolean(shippingError)} value={shippingCountry} onChange={(event) => setShippingCountry(event.target.value)}>
                <option value="" disabled>Select a delivery country</option>
                {destinations.map(({ code }) => <option key={code} value={code}>{new Intl.DisplayNames(['en'], { type: 'region' }).of(code)}</option>)}
              </select></label>
              {selectedDestination && <fieldset className="checkout-shipping-methods">
                <legend>Choose a delivery option</legend>
                {availableShippingMethods.map((method) => <label className="checkout-shipping-method" key={method.id}>
                  <input type="radio" name="shipping-method" value={method.id} checked={(selectedShippingMethod?.id || '') === method.id} onChange={() => setShippingMethodId(method.id)} />
                  <span><strong>{method.name}</strong><small>{method.deliveryEstimate || 'Delivery timing will be confirmed with you before dispatch.'}</small></span>
                  <b>{money(Number(method.fee) || 0)}</b>
                </label>)}
              </fieldset>}
              {shippingLoading && <p className="checkout-country-status">Loading delivery countries…</p>}
              {shippingError && <p className="checkout-inline-error" role="alert">{shippingError}</p>}
              {error && <p className="checkout-inline-error" role="alert">{error}</p>}
              <label className="checkout-whatsapp-optin">
                <input type="checkbox" checked={whatsappOrderCopy} onChange={(event) => setWhatsappOrderCopy(event.target.checked)} />
                <span>Send my order confirmation to me on WhatsApp (optional)</span>
              </label>
              <p className="checkout-policy-note">By placing your order, you agree to our <Link to="/terms">terms and conditions</Link>. See our <Link to="/privacy">privacy notice</Link>, <Link to="/shipping">shipping policy</Link> and <Link to="/returns-refunds">returns policy</Link>.</p>
              <button className="shop-now checkout-start" type="button" onClick={startPayment} disabled={busy || missingPrice || shippingLoading || Boolean(shippingError) || !selectedDestination || !selectedShippingMethod}>
                {busy ? <><LoaderCircle className="button-spinner" size={18} /> OPENING PAYSTACK...</> : <><LockKeyhole size={17} /> PAY WITH PAYSTACK</>}
              </button>
          </>
        </section>

        <aside className="checkout-summary">
          <h2>Your order</h2>
          {cart.map((row) => <div className="checkout-item" key={row.id}><span>{row.product?.name} × {row.qty}</span><b>{Number(row.product?.price) > 0 ? money(row.product.price * row.qty) : 'Price TBC'}</b></div>)}
          <div className="checkout-totals"><span>Subtotal</span><b>{money(subtotal)}</b><span>{selectedShippingMethod?.name || 'Delivery'}</span><b>{money(delivery)}</b><strong>Total</strong><strong>{money(subtotal + delivery)}</strong></div>
          <p className="checkout-country-status"><strong>Estimated delivery:</strong> {selectedShippingMethod?.deliveryEstimate || 'We will confirm delivery timing before dispatch.'}</p>
          {selectedDestination?.zone.changeOfMindReturnCost && <p className="checkout-country-status"><strong>Return delivery cost:</strong> {selectedDestination.zone.changeOfMindReturnCost}</p>}
          <Link to="/cart">EDIT BASKET</Link>
        </aside>
      </div>
    </main>
  );
}
