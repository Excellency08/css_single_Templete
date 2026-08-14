const express = require('express');
const router = express.Router();
const db = require('../db');
const { cleanField } = require('../utils');
const mailer = require('../mailer');
const { body, validationResult } = require('express-validator');

function ensureAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  return res.status(401).json({ error: true, message: 'Unauthorized' });
}

router.get('/', ensureAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name, email, company, phone, industry, topic, timeline, employees, message, urgent, priority, status, created_at FROM consultation_requests ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('Failed to fetch consultations:', err);
    res.status(500).json({ error: true, message: 'Failed to fetch consultations' });
  }
});

router.post(
  '/',
  [
    body('name').isString().trim().isLength({ min: 1, max: 255 }),
    body('email').isEmail().normalizeEmail().isLength({ max: 255 }),
    body('company').optional().trim().isLength({ max: 255 }),
    body('phone').optional().trim().isLength({ max: 100 }),
    body('industry').optional().trim().isLength({ max: 100 }),
    body('topic').optional().trim().isLength({ max: 100 }),
    body('timeline').optional().trim().isLength({ max: 100 }),
    body('employees').optional().trim().isLength({ max: 50 }),
    body('message').isString().trim().isLength({ min: 1, max: 2000 }),
    body('urgent').optional().isIn(['yes', 'no', 'true', 'false', 0, 1, '0', '1']),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: true, message: 'Validation failed', details: errors.array() });
    }

    const data = req.body || {};
    const email = cleanField(data.email, 255);
    const urgent = String(data.urgent || '').toLowerCase() === 'yes' ? 1 : 0;
    const priority = urgent ? 'HIGH' : 'NORMAL';

    const payload = {
      name: cleanField(data.name, 255),
      email,
      company: cleanField(data.company || '', 255),
      phone: cleanField(data.phone || '', 100),
      industry: cleanField(data.industry || '', 100),
      topic: cleanField(data.topic || '', 100),
      timeline: cleanField(data.timeline || '', 100),
      employees: cleanField(data.employees || '', 50),
      message: cleanField(data.message, 2000),
      urgent,
      priority,
    };

    try {
      await db.execute(
        `INSERT INTO consultation_requests (name, email, company, phone, industry, topic, timeline, employees, message, urgent, priority) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          payload.name,
          payload.email,
          payload.company,
          payload.phone,
          payload.industry,
          payload.topic,
          payload.timeline,
          payload.employees,
          payload.message,
          payload.urgent,
          payload.priority,
        ]
      );

      res.json({ success: true, message: 'Consultation request submitted successfully' });

      // fire-and-forget email notification
      try {
        await mailer.sendNotificationEmails({ payload, reqHostname: req.hostname });
      } catch (err) {
        console.error('Mailer error:', err && err.message ? err.message : err);
      }
    } catch (err) {
      console.error('Failed to save consultation request:', err);
      res.status(500).json({ error: true, message: 'Failed to save consultation request' });
    }
  }
);

module.exports = router;
