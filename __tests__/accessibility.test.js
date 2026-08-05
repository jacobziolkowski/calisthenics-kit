const fs = require('fs');
const path = require('path');

beforeAll(() => {
  const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
  document.open();
  document.write(html);
  document.close();
});

describe('Accessibility', () => {
  test('page has a lang attribute on <html>', () => {
    expect(document.documentElement.getAttribute('lang')).toBe('en');
  });

  test('page has exactly one <h1>', () => {
    expect(document.querySelectorAll('h1')).toHaveLength(1);
  });

  test('page title is set', () => {
    expect(document.title).toBeTruthy();
  });

  test('viewport meta tag is present for mobile accessibility', () => {
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
  });

  test('clickable day cards lack aria-expanded (known gap — should be added)', () => {
    // Interactive cards toggling content visibility should expose aria-expanded
    // to screen readers. This test documents the gap; fix by adding
    // aria-expanded="false" and toggling it in the toggle() function.
    const clickableCards = Array.from(document.querySelectorAll('.week-grid .day-card[onclick]'));
    const missing = clickableCards.filter(c => !c.hasAttribute('aria-expanded'));
    expect(missing.length).toBe(clickableCards.length);
  });

  test('clickable day cards lack role="button" (known gap)', () => {
    // <div onclick="..."> without role="button" is not keyboard-accessible.
    // Fix by adding role="button" and tabindex="0" to each clickable day header.
    const clickableCards = Array.from(document.querySelectorAll('.week-grid .day-card[onclick]'));
    const missing = clickableCards.filter(c => c.getAttribute('role') !== 'button');
    expect(missing.length).toBe(clickableCards.length);
  });
});
