const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Submit contact form
router.post('/submit', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const user_id = req.isAuthenticated() ? req.user.id : null;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and message are required' 
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid email format' 
      });
    }

    const result = await pool.query(
      `INSERT INTO contact_submissions (name, email, subject, message, user_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, created_at`,
      [name, email, subject || 'General Inquiry', message, user_id]
    );

    res.json({ 
      success: true, 
      message: 'Thank you for contacting us! We will get back to you soon.',
      submission_id: result.rows[0].id
    });
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: 'Error submitting contact form', 
      error: err.message 
    });
  }
});

module.exports = router;
