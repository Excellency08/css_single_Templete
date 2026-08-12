// Lightweight validation middleware used when express-validator is unavailable
function validateConsultation(req, res, next) {
  const data = req.body || {};
  const errors = [];

  function add(field, msg) { errors.push({ param: field, msg }); }

  if (!data.name || String(data.name).trim().length === 0) add('name', 'Name is required');
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email))) add('email', 'Valid email required');
  if (!data.message || String(data.message).trim().length === 0) add('message', 'Message is required');

  // length checks
  if (data.name && String(data.name).length > 255) add('name', 'Name too long');
  if (data.email && String(data.email).length > 255) add('email', 'Email too long');
  if (data.company && String(data.company).length > 255) add('company', 'Company too long');
  if (data.phone && String(data.phone).length > 100) add('phone', 'Phone too long');
  if (data.message && String(data.message).length > 2000) add('message', 'Message too long');

  if (errors.length) return res.status(400).json({ error: true, message: 'Validation failed', details: errors });
  return next();
}

module.exports = { validateConsultation };
