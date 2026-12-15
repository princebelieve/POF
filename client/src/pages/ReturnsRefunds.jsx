import { Link } from 'react-router-dom';
import StaticContentPage from '../components/layout/StaticContentPage';

export default function ReturnsRefunds(){return <StaticContentPage slug="returns-refunds"><p className="kicker">CUSTOMER INFORMATION</p><h1>Returns &amp; refunds</h1>
  <p>We want you to feel confident shopping with POF Collections. Please check the product name, age range, price and order summary before completing payment.</p>
  <h2>If an item is different from what you ordered</h2><p>POF Collections offers a 100% refund guarantee for an item received different from the item ordered, subject to this returns policy and verification of the order. Contact us with your order reference and a description of the difference. We may ask for a clear photo to help identify the issue. We will confirm the next steps and arrange a refund for the affected item once the claim is confirmed.</p>
  <h2>Damaged or faulty items</h2><p>If an item arrives damaged or develops a fault, contact us with your order reference and details. Please keep the item and packaging until we have discussed the return or replacement with you. We will review the issue and work with you on an appropriate resolution.</p>
  <h2>Change of mind</h2><p>Please contact us before returning an item because you have changed your mind. We will confirm whether the item can be returned, its condition requirements and any direct return delivery cost. Any applicable return cost will be explained before the return is arranged.</p>
  <h2>Refunds</h2><p>Approved refunds are sent to the original payment method through Paystack where possible. The time for funds to appear may depend on the payment provider or bank. We will share the refund status with you through the contact channel used for your request.</p>
  <h2>How to contact us</h2><p>Use the social channels on our <Link to="/contact">Contact page</Link> and include your order reference. Please do not send full card or bank credentials in a message.</p>
  <p>This policy does not remove any consumer rights that apply under Nigerian law. If we update this policy, the version applicable to your order will be available on this page.</p>
</StaticContentPage>}
