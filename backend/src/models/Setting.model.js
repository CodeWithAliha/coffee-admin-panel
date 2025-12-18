const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
  shopName: String,
  logo: String,
  themeColor: String,
}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);
