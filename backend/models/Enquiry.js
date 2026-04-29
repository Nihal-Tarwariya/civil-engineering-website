const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  service: { type: String, required: true },
  projectDetails: { type: String, required: true },
  budget: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', enquirySchema);
