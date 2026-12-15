const express = require('express');
const crypto = require('crypto');
const Product = require('../models/Product');
const Order = require('../models/Order');
const StoreSettings = require('../models/StoreSettings');
const { shippingMethodsForZone } = require('../utils/shippingMethods');
const { sendPaidOrderNotification, sendCustomerOrderCopy } = require('../services/whatsapp');
const { sendPaidOrderEmail } = require('../services/gmail.service');

const router = express.Router();
const clientUrl = () => (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/$/, '');

async function paystackRequest(url, options={}) {
  const secret=process.env.PAYSTACK_SECRET_KEY;
  if(!secret) throw new Error('Paystack is not configured. Add PAYSTACK_SECRET_KEY to the server environment.');
  const response=await fetch(url,{...options,headers:{Authorization:`Bearer ${secret}`,'Content-Type':'application/json',...(options.headers||{})}});
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.status) throw new Error(result.message||'Paystack could not complete this request.');
  return result.data;
}

async function recordSuccessfulCharge(transaction) {
  if(!transaction||transaction.status!=='success'||transaction.currency!=='NGN') return null;
  const existing=await Order.findOne({paystackReference:String(transaction.reference||'')});
  if(!existing||Number(transaction.amount)!==Math.round(Number(existing.amount)*100)) return null;
  if(existing.status==='paid') return existing;
  const order=await Order.findOneAndUpdate(
    { _id: existing._id, status: { $ne: 'paid' } },
    { $set: { status: 'paid', paystackTransactionId: String(transaction.id||'') } },
    { returnDocument: 'after' },
  );
  if(!order) return Order.findById(existing._id);
  try { await sendPaidOrderNotification(order); } catch(error) { console.error('WhatsApp order notification failed:',error.message); }
  try { const copy=await sendCustomerOrderCopy(order); if(copy.sent){order.customerWhatsappNotifiedAt=new Date();order.customerWhatsappMessageId=copy.messageId||'';await order.save();} } catch(error) { console.error('Customer WhatsApp confirmation failed:',error.message); }
  try { await sendPaidOrderEmail(order); order.orderEmailNotifiedAt=new Date(); await order.save(); } catch(error) { console.error('Order email notification failed:',error.message); }
  return order;
}

function transactionDetails(order, transaction) {
  let items=[]; try { items=JSON.parse(order.items||'[]'); } catch {}
  return { status:order.status, reference:order.paystackReference, amountTotal:Math.round(Number(order.amount||0)*100), currency:'NGN', customerName:order.customerName||'', customerEmail:order.customerEmail||'', customerPhone:order.customerPhone||'', shippingAddress:{line1:order.deliveryAddress||'',line2:order.deliveryAddress2||'',city:order.deliveryCity||'',state:order.deliveryState||'',postalCode:order.deliveryPostcode||'',country:order.deliveryCountry||'NG'}, deliveryMethod:order.deliveryMethodName||'', deliveryEstimate:order.deliveryEstimate||'', items, transactionId:transaction?.id||order.paystackTransactionId||'' };
}

router.get('/verify/:reference',async(req,res)=>{
  try {
    const reference=String(req.params.reference||'').slice(0,100);
    if(!/^POF-[A-Za-z0-9-]+$/.test(reference)) return res.status(400).json({message:'Invalid payment reference.'});
    const transaction=await paystackRequest(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`);
    const order=await Order.findOne({paystackReference:reference});
    if(!order) return res.status(404).json({message:'We could not find an order for this payment reference.'});
    if(transaction.reference!==reference||transaction.currency!=='NGN'||Number(transaction.amount)!==Math.round(Number(order.amount)*100)) return res.status(402).json({message:'The payment amount could not be matched to this order.'});
    if(transaction.status==='success') await recordSuccessfulCharge(transaction);
    else if(['failed','abandoned'].includes(transaction.status)) await Order.updateOne({paystackReference:reference,status:'pending'},{$set:{status:'failed'}});
    const current=await Order.findOne({paystackReference:reference});
    res.set('Cache-Control','no-store');
    return res.json(transactionDetails(current,transaction));
  } catch(error) { return res.status(502).json({message:error.message||'We could not verify this payment with Paystack.'}); }
});

router.post('/create-cart-session',async(req,res)=>{
  try {
    const site=(await StoreSettings.findOne({key:'store'}))?.site;
    if(site?.maintenance||site?.blockCheckout) return res.status(503).json({message:'Checkout is temporarily unavailable. Please check back shortly.'});
    const {items,customer={},shippingCountry='NG',shippingMethodId,whatsappOrderCopy=false}=req.body;
    if(!Array.isArray(items)||items.length===0||items.length>30) return res.status(400).json({message:'Your basket is empty or too large.'});
    const required={name:customer.name,email:customer.email,phone:customer.phone,address:customer.address,city:customer.city,state:customer.state};
    if(Object.values(required).some(value=>!String(value||'').trim())) return res.status(400).json({message:'Add your name, email, phone number and delivery address before continuing.'});
    const normalized=items.map(({id,qty})=>({id:String(id||''),qty:Number(qty)}));
    if(normalized.some(item=>!Number.isInteger(item.qty)||item.qty<1||item.qty>10)) return res.status(400).json({message:'Each item quantity must be between 1 and 10.'});
    if(normalized.some(item=>!/^[a-f\d]{24}$/i.test(item.id))) return res.status(400).json({message:'One or more items are no longer available. Refresh the shop and try again.'});
    const productDocs=await Product.find({_id:{$in:normalized.map(item=>item.id)}});
    if(productDocs.length!==new Set(normalized.map(item=>item.id)).size) return res.status(400).json({message:'A product in your basket is no longer available.'});
    const byId=new Map(productDocs.map(product=>[String(product._id),product]));
    const orderItems=normalized.map(({id,qty})=>{const p=byId.get(id);const price=Number(p?.price);if(!Number.isFinite(price)||price<=0)throw new Error(`${p?.name||'An item'} does not have a valid price.`);return{id,name:p.name,quantity:qty,qty,amount:price*qty,unitPrice:price,ageRange:p.ageRange||'',currency:'NGN'};});
    const settings=await StoreSettings.findOne({key:'store'});
    const zones=settings?.shippingZones?.length?settings.shippingZones:[{name:'Nigeria',countries:['NG'],fee:0,methods:[{id:'ng-standard',name:'Nationwide delivery',fee:0}]}];
    const country=String(shippingCountry||'NG').toUpperCase();
    const zone=zones.find(item=>item.countries.includes(country));
    if(!zone)return res.status(400).json({message:'This delivery destination is not available yet. Please contact POF Collections before ordering.'});
    const methods=shippingMethodsForZone(zone),method=methods.find(item=>item.id===String(shippingMethodId||methods[0]?.id));
    if(!method)return res.status(400).json({message:'Choose a valid delivery option for your destination.'});
    const deliveryFee=Number(method.fee||0),subtotal=orderItems.reduce((sum,item)=>sum+item.amount,0),amount=subtotal+deliveryFee;
    if(amount<50)return res.status(400).json({message:'Paystack checkout requires an order of at least ₦50.'});
    const reference=`POF-${Date.now()}-${crypto.randomBytes(6).toString('hex')}`;
    const order=await Order.create({items:JSON.stringify(orderItems),customerName:String(customer.name).trim().slice(0,120),customerEmail:String(customer.email).trim().slice(0,254),customerPhone:String(customer.phone).trim().slice(0,40),customerPhoneDigits:String(customer.phone).replace(/\D/g,'').slice(0,24),deliveryAddress:String(customer.address).trim().slice(0,250),deliveryAddress2:String(customer.address2||'').trim().slice(0,250),deliveryCity:String(customer.city).trim().slice(0,100),deliveryState:String(customer.state).trim().slice(0,100),deliveryPostcode:String(customer.postcode||'').trim().slice(0,24),deliveryCountry:country,deliveryMethodId:method.id,deliveryMethodName:method.name,deliveryEstimate:method.deliveryEstimate||'',deliveryFee,paystackReference:reference,amount,status:'pending',customerWhatsappOptIn:whatsappOrderCopy===true});
    try {
      const payment=await paystackRequest('https://api.paystack.co/transaction/initialize',{method:'POST',body:JSON.stringify({email:order.customerEmail,amount:Math.round(amount*100),currency:'NGN',reference,callback_url:`${clientUrl()}/checkout/success`,metadata:{order_id:String(order._id),items:orderItems.map(({name,quantity,unitPrice})=>({name,quantity,unitPrice}))},channels:['card','bank','bank_transfer','ussd','qr']})});
      return res.status(201).json({url:payment.authorization_url,reference,orderId:String(order._id)});
    } catch(error) { await order.deleteOne(); throw error; }
  } catch(error) { return res.status(400).json({message:error.message||'Checkout could not be started. Please try again.'}); }
});

module.exports=router;
module.exports.recordSuccessfulCharge=recordSuccessfulCharge;
