let logger;
try {
  const { createLogger, format, transports } = require('winston');
  const path = require('path');

  logger = createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: format.combine(format.timestamp(), format.errors({ stack: true }), format.splat(), format.json()),
    defaultMeta: { service: 'css-backend' },
    transports: [
      new transports.File({ filename: path.join('logs', 'error.log'), level: 'error' }),
      new transports.File({ filename: path.join('logs', 'combined.log') }),
    ],
  });

  if (process.env.NODE_ENV !== 'production') {
    logger.add(new transports.Console({ format: format.simple() }));
  }
} catch (err) {
  // Fallback simple logger when winston isn't available
  logger = {
    info: (...args) => console.log('[info]', ...args),
    warn: (...args) => console.warn('[warn]', ...args),
    error: (...args) => console.error('[error]', ...args),
    debug: (...args) => console.debug('[debug]', ...args),
  };
}

module.exports = logger;
