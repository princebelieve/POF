const express=require('express');
const crypto=require('crypto');
const {recordSuccessfulCharge}=require('./payment.routes');
const router=express.Router();

router.post('/',async(req,res)=>{
 const secret=process.env.PAYSTACK_SECRET_KEY,signature=String(req.headers['x-paystack-signature']||'');
 if(!secret||!signature||!Buffer.isBuffer(req.body))return res.status(400).send('Invalid webhook request.');
 const expected=crypto.createHmac('sha512',secret).update(req.body).digest('hex');
 const received=Buffer.from(signature,'utf8'),computed=Buffer.from(expected,'utf8');
 if(received.length!==computed.length||!crypto.timingSafeEqual(received,computed))return res.status(401).send('Webhook signature verification failed.');
 let event;try{event=JSON.parse(req.body.toString('utf8'));}catch{return res.status(400).send('Invalid webhook body.');}
 if(event.event!=='charge.success')return res.json({received:true});
 try{const order=await recordSuccessfulCharge(event.data);if(!order)return res.status(400).json({received:false,message:'No matching order was found.'});return res.json({received:true});}
 catch(error){console.error('Paystack webhook processing failed:',error.message);return res.status(500).json({received:false});}
});
module.exports=router;
