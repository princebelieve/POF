import { Link } from 'react-router-dom';
import StaticContentPage from '../components/layout/StaticContentPage';

export default function Terms() {
  return (
    <StaticContentPage slug="terms">
      <p className="kicker">POF COLLECTIONS POLICIES</p>
      <h1>Terms and conditions</h1>
      <p>These Terms and Conditions govern your use of the POF Collections website and purchases made through it. By using the website or placing an order, you agree to these terms. If you do not agree, do not use the website or place an order.</p>

      <h2>1. About POF Collections</h2>
      <p>POF Collections is a Nigerian registered business name (CAC BN 7512301), based in Benin City, Edo State, Nigeria. In these terms, “POF Collections”, “we”, “us” and “our” refer to POF Collections. “You” and “customer” refer to a visitor or customer using this website.</p>

      <h2>2. Products and information</h2>
      <p>POF Collections sells kidswear and related products at retail and wholesale. Product descriptions, photographs, sizes and age ranges are provided to help you choose. Colours may appear differently on different screens. Please review the product details and selected options before placing a retail order. Wholesale enquiries and orders may have separate prices, quantities and delivery arrangements; we will confirm the applicable details with you before accepting a wholesale order. Contact us through our <Link to="/contact">Contact page</Link> for wholesale enquiries or product information.</p>

      <h2>3. Prices and payment</h2>
      <p>We display prices in Nigerian naira unless the checkout states otherwise. The product price, delivery charge and total payable are shown before you continue to payment. Your order is not paid until our payment provider confirms successful payment. Online payments are processed by Paystack and are subject to Paystack’s applicable terms. We do not receive or store your full card number.</p>

      <h2>4. Placing and accepting an order</h2>
      <p>Before paying, review your basket, product options, contact information, delivery address, delivery method and total. Submitting payment details creates an order request; we accept the order after payment has been verified and the order is confirmed. We may contact you using the details provided to clarify an order or arrange delivery. Keep your order reference for enquiries.</p>
      <p>If we cannot fulfil a paid order, we will contact you and arrange a refund for the affected order through the original payment method where possible.</p>

      <h2>5. Delivery</h2>
      <p>We deliver to the destinations and using the delivery options available at checkout. The delivery charge and estimate shown for your selected destination and method apply to that order. Estimates are not guaranteed delivery dates; timing may depend on the destination and courier. You must provide a complete address and a reachable phone number. Our <Link to="/shipping">Shipping Policy</Link> explains delivery arrangements in more detail.</p>

      <h2>6. Changes and cancellation requests</h2>
      <p>Contact us as soon as possible through the WhatsApp number on our <Link to="/contact">Contact page</Link> if you need to correct or cancel an order. We will confirm whether a change or cancellation can be made based on the order’s processing and dispatch status and any rights available under applicable law. If an order has already been dispatched, cancellation may no longer be possible; our <Link to="/returns-refunds">Returns and Refunds Policy</Link> will apply.</p>

      <h2>7. Returns, refunds and consumer rights</h2>
      <p>Our <Link to="/returns-refunds">Returns and Refunds Policy</Link> explains how to contact us about an incorrect, damaged, faulty or otherwise returnable item. Nothing in these terms removes any consumer right or remedy that applies under Nigerian law, including the Federal Competition and Consumer Protection Act 2018.</p>

      <h2>8. Accounts and acceptable use</h2>
      <p>You may shop as a guest or create an account where that option is available. You are responsible for keeping your sign-in details secure and for activity carried out through your account. Use this website lawfully. Do not attempt to disrupt the website, gain unauthorised access, submit false order information or misuse another person’s account or personal information.</p>

      <h2>9. Website content and availability</h2>
      <p>Website text, photographs, graphics and branding belong to POF Collections or their respective owners. You may use this website to browse and shop; you may not reproduce or commercially use its content without permission. We work to keep the website accurate and available, but maintenance, technical issues or circumstances outside our control may temporarily affect access. We will correct material errors and update affected customers where an error impacts an order.</p>

      <h2>10. Privacy</h2>
      <p>Our <Link to="/privacy">Privacy Notice</Link> explains how we use and protect information provided when you browse, create an account or place an order.</p>

      <h2>11. Governing law and contact</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria. For questions, complaints or order support, contact us using the WhatsApp number listed on our <Link to="/contact">Contact page</Link>.</p>
      <p><strong>POF Collections</strong><br />CAC BN 7512301<br />Benin City, Edo State, Nigeria</p>
    </StaticContentPage>
  );
}
