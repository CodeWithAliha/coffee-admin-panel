const Setting = require('../models/Setting.model');

exports.updateSettings = async (req, res) => {
  try {
    const setting = await Setting.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(setting);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getSettings = async (req, res) => {
  try {
    const settings = await Setting.findOne();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
