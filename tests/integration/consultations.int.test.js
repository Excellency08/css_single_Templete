jest.mock('../../backend/db');
jest.mock('../../backend/mailer');

const db = require('../../backend/db');
const mailer = require('../../backend/mailer');
const app = require('../../backend/app');

describe('POST /api/consultations (integration)', () => {
  beforeEach(() => {
    db.execute.mockReset();
    mailer.sendNotificationEmails.mockReset();
  });

  async function runServerAndFetch(path, options) {
    const server = app.listen(0);
    const port = server.address().port;
    try {
      const res = await fetch(`http://127.0.0.1:${port}${path}`, options);
      const body = await res.json().catch(() => null);
      return { status: res.status, body };
    } finally {
      await new Promise((r) => server.close(r));
    }
  }

  test('accepts valid request and stores record', async () => {
    db.execute.mockResolvedValueOnce([{ insertId: 1 }]);
    mailer.sendNotificationEmails.mockResolvedValueOnce(true);

    const payload = {
      name: 'Integration User',
      email: 'int+user@example.com',
      company: 'Integration Co',
      phone: '+123',
      industry: 'Tech',
      topic: 'Demo',
      timeline: '1 month',
      employees: '10',
      message: 'Integration test',
      urgent: 'no'
    };

    const res = await runServerAndFetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(db.execute).toHaveBeenCalled();
    expect(mailer.sendNotificationEmails).toHaveBeenCalled();
  });

  test('rejects invalid request (missing required field)', async () => {
    const payload = { email: 'bad@example.com' };
    const res = await runServerAndFetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe(true);
  });
});
