const express = require('express');
const path = require('path');
const router = express.Router();
const { safeCompare, sanitizeHtml } = require('../utils');
const config = require('../config');
const db = require('../db');

function ensureAdmin(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  return res.redirect('/admin/login');
}

router.get('/', (req, res) => {
  if (req.session && req.session.isAdmin) return res.redirect('/admin/dashboard');
  return res.redirect('/admin/login');
});

router.get('/login', (req, res) => {
  if (req.session && req.session.isAdmin) return res.redirect('/admin/dashboard');
  return res.sendFile(path.join(__dirname, '..', '..', 'public', 'admin-login.html'));
});

router.post('/login', express.urlencoded({ extended: true }), (req, res) => {
  const { username, password } = req.body || {};
  if (safeCompare(username, config.adminUser) && safeCompare(password, config.adminPass)) {
    req.session.isAdmin = true;
    return res.redirect('/admin/dashboard');
  }
  return res.status(401).send('Invalid credentials. <a href="/admin/login">Try again</a>');
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/admin/login'));
});

router.get('/dashboard', ensureAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name, email, company, phone, industry, topic, timeline, employees, message, urgent, priority, status, created_at FROM consultation_requests ORDER BY created_at DESC');
    const rowsHtml = rows
      .map((row) => `
        <tr>
          <td>${row.id}</td>
          <td>${new Date(row.created_at).toLocaleString()}</td>
          <td>${sanitizeHtml(row.name)}</td>
          <td>${sanitizeHtml(row.email)}</td>
          <td>${sanitizeHtml(row.company)}</td>
          <td>${sanitizeHtml(row.phone)}</td>
          <td>${sanitizeHtml(row.industry)}</td>
          <td>${sanitizeHtml(row.topic)}</td>
          <td>${sanitizeHtml(row.timeline)}</td>
          <td>${sanitizeHtml(row.employees)}</td>
          <td>${row.urgent ? 'Yes' : 'No'}</td>
          <td>${sanitizeHtml(row.priority)}</td>
          <td>${sanitizeHtml(row.status)}</td>
          <td>${sanitizeHtml(row.message)}</td>
        </tr>
      `)
      .join('');

    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Admin Dashboard</title>
        <style>
          body { font-family: system-ui, sans-serif; margin: 24px; background: #f8fafc; color: #0f172a; }
          h1 { margin-bottom: 12px; }
          table { width: 100%; border-collapse: collapse; background: white; }
          th, td { text-align: left; padding: 12px; border: 1px solid #e2e8f0; vertical-align: top; }
          th { background: #e2e8f0; }
          tbody tr:nth-child(even) { background: #f1f5f9; }
          td { max-width: 220px; word-break: break-word; }
          .tag { display: inline-flex; padding: 4px 10px; border-radius: 999px; background: #dbeafe; color: #1e3a8a; font-size: 0.85rem; font-weight: 700; }
          .logout { display: inline-block; margin-bottom: 16px; padding: 10px 14px; background: #2563eb; color: white; border-radius: 999px; text-decoration: none; }
        </style>
      </head>
      <body>
        <a class="logout" href="/admin/logout">Sign out</a>
        <h1>Consultation Requests</h1>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Created</th>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
              <th>Phone</th>
              <th>Industry</th>
              <th>Topic</th>
              <th>Timeline</th>
              <th>Employees</th>
              <th>Urgent</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </body>
      </html>
    `);
  } catch (error) {
    console.error('Failed to render admin page:', error);
    res.status(500).send('Failed to load admin dashboard.');
  }
});

module.exports = { router, ensureAdmin };
