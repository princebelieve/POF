import { useEffect, useState } from 'react';
import StaticContentPage from '../components/layout/StaticContentPage';
import { API } from '../data/catalog';
import { money } from '../utils/products';

const regionNames=new Intl.DisplayNames(['en'],{type:'region'});
export default function Shipping(){
 const [zones,setZones]=useState([]);
 useEffect(()=>{fetch(`${API}/api/settings`).then(r=>r.ok?r.json():null).then(d=>setZones(Array.isArray(d?.shippingZones)?d.shippingZones:[])).catch(()=>{});},[]);
 return <StaticContentPage slug="shipping" afterContent={zones.length>0?<section className="cms-live-shipping"><h2>Delivery options by destination</h2>{zones.map(zone=><section key={zone.name}><h3>{zone.name} ({zone.countries.map(code=>regionNames.of(code)||code).join(', ')})</h3><ul>{(zone.methods?.length?zone.methods:[{id:'standard',name:'Standard delivery',fee:zone.fee,deliveryEstimate:zone.deliveryEstimate}]).map(method=><li key={method.id}><strong>{method.name}:</strong> {money(method.fee)} · {method.deliveryEstimate||'Please refer to the estimate shown at checkout.'}</li>)}</ul></section>)}</section>:null}>
  <p className="kicker">CUSTOMER INFORMATION</p><h1>Shipping policy</h1>
  <p>POF Collections is based in Benin City, Edo State. We arrange delivery across Nigeria and accept international delivery enquiries. The available destinations, delivery options, charges and estimates are shown during checkout.</p>
  <h2>Order processing</h2><p>After payment is confirmed, we prepare the order and arrange dispatch. Processing and courier timing can vary by destination and current delivery conditions.</p>
  <h2>Delivery charges and estimates</h2><p>The delivery charge and estimate shown at checkout apply to your order. International delivery availability, timing and cost can depend on the destination and parcel. Please contact us before placing an international order if your destination is not available in the checkout list.</p>
  <h2>Delivery details</h2><p>Please provide an accurate address, state and reachable phone number. Contact us promptly if you notice a delivery detail is incorrect. Where courier tracking is available, we will share it after dispatch.</p>
  <h2>Delivery questions</h2><p>If a parcel is delayed, missing or delivered to the wrong address, contact us with your order reference through our <a href="/contact">social pages</a>. We will check the delivery details and help resolve the issue.</p>
 </StaticContentPage>;
}
