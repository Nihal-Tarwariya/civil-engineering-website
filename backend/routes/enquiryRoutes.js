const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// POST /api/enquiries - Create a new enquiry
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, service, projectDetails, budget } = req.body;
    
    const newEnquiry = new Enquiry({
      name,
      phone,
      email,
      service,
      projectDetails,
      budget
    });

    await newEnquiry.save();
    
    res.status(201).json({ message: 'Enquiry submitted successfully', enquiry: newEnquiry });
  } catch (error) {
    console.error('Error saving enquiry:', error);
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
});

// GET /api/enquiries - Get all enquiries (for Admin)
router.get('/', async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.status(200).json(enquiries);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching enquiries.' });
  }
});

module.exports = router;
