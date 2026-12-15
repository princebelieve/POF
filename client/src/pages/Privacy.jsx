import { Link } from 'react-router-dom';
import StaticContentPage from '../components/layout/StaticContentPage';

export default function Privacy(){return <StaticContentPage slug="privacy"><p className="kicker">YOUR INFORMATION</p><h1>Privacy notice</h1>
  <p>POF Collections uses personal information to take orders, arrange delivery, support customer accounts and respond to enquiries. This notice describes the information used by the shop and the choices available to you.</p>
  <h2>Information we collect</h2><p>When you order or create an account, we may collect your name, email address, phone number, delivery address, order details and account information. The website also uses basic technical information needed to keep the service secure and working.</p>
  <h2>How we use it</h2><p>We use this information to process and verify payment, prepare and deliver orders, answer enquiries, manage accounts and meet business record-keeping requirements. We do not sell customer information.</p>
  <h2>Payment processing</h2><p>Paystack processes online payments. Your payment details are sent to Paystack through its secure checkout; POF Collections receives transaction status and a payment reference, not your full card number. Paystack handles payment information under its own privacy and security terms.</p>
  <h2>Service providers</h2><p>Information needed to run the shop may be processed by providers for payment, website hosting, database storage, image storage, email verification and delivery. We share only information needed for those services and take reasonable steps to protect it.</p>
  <h2>Retention and security</h2><p>Order and transaction records are kept for as long as needed to fulfil orders, handle enquiries and meet applicable record-keeping requirements. Account information is retained while an account is active. We use reasonable safeguards, although no internet service can promise absolute security.</p>
  <h2>Your choices</h2><p>You can contact us to ask about the personal information associated with your account or order, request a correction, or ask us to remove information where we are able to do so. Some order records may need to be retained for legitimate business or legal reasons. Contact us through the social links on our <Link to="/contact">Contact page</Link>.</p>
  <h2>Applicable privacy law</h2><p>We aim to handle personal information in accordance with applicable Nigerian data protection requirements, including the Nigeria Data Protection Act 2023.</p>
  <p><strong>Business:</strong> POF Collections · CAC BN 7512301<br /><strong>Location:</strong> Benin City, Edo State, Nigeria</p>
</StaticContentPage>}
