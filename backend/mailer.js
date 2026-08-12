const nodemailer = require('nodemailer');
let transporter = null;
let isTest = false;

async function initMailer() {
  try {
    if (process.env.SMTP_HOST) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true' || false,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      });
      isTest = false;
      console.log('Mailer configured using SMTP host:', process.env.SMTP_HOST);
    } else {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: { user: testAccount.user, pass: testAccount.pass },
      });
      isTest = true;
      console.log('Mailer configured using Ethereal test account. Preview emails in logs.');
    }
  } catch (err) {
    console.error('Failed to initialize mailer:', err && err.message ? err.message : err);
    transporter = null;
  }
}

async function sendNotificationEmails({ payload, reqHostname }) {
  if (!transporter) return null;
  const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER || 'admin@example.com';
  const fromAddress = process.env.EMAIL_FROM || `no-reply@${reqHostname || 'localhost'}`;

  const adminSubject = `New consultation request from ${payload.name}`;
  const adminText = `New consultation request:\n\nName: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company}\nPhone: ${payload.phone}\nIndustry: ${payload.industry}\nTopic: ${payload.topic}\nTimeline: ${payload.timeline}\nEmployees: ${payload.employees}\nUrgent: ${payload.urgent ? 'Yes' : 'No'}\nPriority: ${payload.priority}\nMessage:\n${payload.message}`;

  const userSubject = `We received your consultation request`;
  const userText = `Hi ${payload.name},\n\nThanks for contacting us. We received your consultation request and will respond within one business day.\n\nSummary:\n${adminText}\n\nRegards,\nTeam`;

  const adminInfo = await transporter.sendMail({ from: fromAddress, to: adminEmail, subject: adminSubject, text: adminText });
  const userInfo = await transporter.sendMail({ from: fromAddress, to: payload.email, subject: userSubject, text: userText });

  if (isTest) {
    console.log('Admin email preview URL:', nodemailer.getTestMessageUrl(adminInfo));
    console.log('User email preview URL:', nodemailer.getTestMessageUrl(userInfo));
  }

  return { adminInfo, userInfo };
}

module.exports = { initMailer, sendNotificationEmails };
