const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const config = require('./config');
const consultationsRouter = require('./routes/consultations');
const adminRoutes = require('./routes/admin');

const app = express();
const logger = require('./logger');
let morgan;
try {
	morgan = require('morgan');
} catch (err) {
	// fallback: minimal morgan-like middleware
	morgan = () => (req, res, next) => next();
}

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, standardHeaders: true, legacyHeaders: false });

app.use(helmet());
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// HTTP request logging (use morgan if available)
if (typeof morgan === 'function' && morgan.length >= 1) {
	try {
		app.use(morgan('combined', { stream: { write: (msg) => logger.info(msg.trim()) } }));
	} catch (err) {
		// ignore
	}
}

if (config.nodeEnv === 'production') app.set('trust proxy', 1);

app.use(session({ secret: config.sessionSecret, resave: false, saveUninitialized: false, cookie: { httpOnly: true, secure: config.nodeEnv === 'production', sameSite: 'lax', maxAge: 1000 * 60 * 60 } }));

// Block access to sensitive root files if requested
const blockedFiles = new Set(['server.js', 'package.json', 'package-lock.json', 'db.js', '.env', '.gitignore', 'create_tables.sql', 'README.md']);
app.use((req, res, _next) => { const fileName = path.basename(req.path); if (blockedFiles.has(fileName)) return res.sendStatus(403); _next(); });

// error handler
app.use((err, req, res, _next) => {
	logger.error('Unhandled error: %O', err);
	res.status(err.status || 500).json({ error: true, message: err.message || 'Internal Server Error' });
});

// Serve static from public
app.use(express.static(path.join(__dirname, '..', 'public')));

// API routes
app.use('/api/consultations', apiLimiter, consultationsRouter);

// Admin routes (login/logout/dashboard)
app.use('/admin', adminRoutes.router);

// Health
app.get('/api/health', (req, res) => res.json({ success: true, message: 'Node backend is running' }));

// Fallback 404
app.use((req, res) => res.status(404).json({ error: true, message: 'Not found' }));

module.exports = app;
