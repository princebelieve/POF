//server/src/models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  productId: String,
  items: String,
  customerName: String,
  customerEmail: String,
  customerPhone: String,
  customerPhoneDigits: String,
  deliveryAddress: String,
  deliveryAddress2: String,
  deliveryCity: String,
  deliveryState: String,
  deliveryPostcode: String,
  deliveryCountry: String,
  deliveryMethodId: String,
  deliveryMethodName: String,
  deliveryEstimate: String,
  deliveryFee: Number,

  orderEmailNotifiedAt: Date,
  orderEmailNotificationError: String,

  paystackReference: {
    type: String,
    unique: true,
  },
  paystackTransactionId: String,
  currency: { type: String, default: "NGN" },

  amount: Number,
  whatsappNotifiedAt: Date,
  whatsappMessageId: String,
  whatsappNotificationError: String,
  whatsappDeliveryStatus: String,
  whatsappStatusUpdatedAt: Date,
  whatsappDeliveryError: String,
  customerWhatsappOptIn: Boolean,
  customerWhatsappOptInAt: Date,
  customerWhatsappNotifiedAt: Date,
  customerWhatsappMessageId: String,
  customerWhatsappNotificationError: String,
  customerWhatsappDeliveryStatus: String,
  customerWhatsappStatusUpdatedAt: Date,
  customerWhatsappDeliveryError: String,
  whatsappReplies: [{
    messageId: String,
    from: String,
    text: String,
    receivedAt: Date,
  }],
  status: {
    type: String,
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", orderSchema);
