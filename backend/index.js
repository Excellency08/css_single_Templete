const app = require('./app');
const config = require('./config');
const mailer = require('./mailer');

async function start() {
  try {
    await mailer.initMailer();
  } catch (err) {
    console.error('Mailer init failed:', err);
  }

  app.listen(config.port, () => {
    console.log(`Server listening at http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
