const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerName: String,
  customerPhone: String,
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      qty: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  status: { type: String, default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
