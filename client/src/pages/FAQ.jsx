import { Link } from 'react-router-dom';
export default function FAQ(){const qa=[
 ['How do I place an order?','Choose your styles and age ranges, add them to your bag, then enter your delivery details and pay securely with Paystack.'],
 ['What currency are prices shown in?','Prices are shown in Nigerian naira (₦).'],
 ['Which ages do you stock?','Each product listing shows the age range supplied for that style. Please check the range before adding an item to your bag.'],
 ['Where is POF Collections based?','We are based in Benin City, Edo State, Nigeria.'],
 ['Do you deliver outside Benin City?','Yes. Nationwide delivery across Nigeria is available. International delivery enquiries are welcome; options and charges depend on the destination.'],
 ['What if I receive a different item?','POF Collections offers a 100% refund guarantee for an item received different from what you ordered, subject to the returns policy. Contact us with your order reference.'],
 ['How can I ask about a style or order?','Reach us through the links on our Contact page and include the product or order reference.'],
 ['What payment methods can I use?','Paystack shows the payment methods available for your checkout. Payment is verified before an order is marked paid.'],
 ];return <main className="page text-page"><p className="kicker">HELP &amp; INFORMATION</p><h1>Frequently asked questions</h1><p>Helpful answers for shopping with POF Collections.</p>{qa.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<p>Need more help? <Link to="/contact">Contact POF Collections</Link>.</p></main>}
