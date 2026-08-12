const { cleanField, sanitizeHtml, safeCompare } = require('../backend/utils');

describe('utils', () => {
  test('cleanField trims and limits length', () => {
    const long = 'a'.repeat(3000);
    expect(cleanField('  hello  ')).toBe('hello');
    expect(cleanField(long, 100)).toHaveLength(100);
  });

  test('sanitizeHtml escapes tags', () => {
    const input = '<script>alert("x")</script>&"\'';
    const out = sanitizeHtml(input);
    expect(out).not.toContain('<');
    expect(out).toContain('&lt;');
  });

  test('safeCompare returns true for equal strings and false otherwise', () => {
    expect(safeCompare('abc', 'abc')).toBe(true);
    expect(safeCompare('abc', 'abcd')).toBe(false);
    expect(safeCompare('', '')).toBe(true);
  });
});
