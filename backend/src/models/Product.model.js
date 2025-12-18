const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, default: 'coffee' },
    stock: { type: Number, default: 0 },
    image: { type: String }, // sirf image ka name / url
    status: { type: String, default: 'available' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
