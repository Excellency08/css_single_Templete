const config = require('../backend/config');

describe('config', () => {
  test('exports required properties', () => {
    expect(typeof config.port).toBe('number');
    expect(typeof config.corsOrigin).toBe('string');
    expect(typeof config.adminUser).toBe('string');
    expect(typeof config.nodeEnv).toBe('string');
  });
});
