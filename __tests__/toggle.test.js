const { toggle } = require('../src/toggle');

describe('toggle()', () => {
  let card;

  beforeEach(() => {
    card = document.createElement('div');
    card.className = 'day-card';
  });

  test('adds "open" class when card is closed', () => {
    toggle(card);
    expect(card.classList.contains('open')).toBe(true);
  });

  test('removes "open" class when card is already open', () => {
    card.classList.add('open');
    toggle(card);
    expect(card.classList.contains('open')).toBe(false);
  });

  test('toggling twice returns card to original closed state', () => {
    toggle(card);
    toggle(card);
    expect(card.classList.contains('open')).toBe(false);
  });

  test('toggling three times leaves card open', () => {
    toggle(card);
    toggle(card);
    toggle(card);
    expect(card.classList.contains('open')).toBe(true);
  });

  test('does not affect other classes on the card', () => {
    card.classList.add('rest-day');
    toggle(card);
    expect(card.classList.contains('rest-day')).toBe(true);
    expect(card.classList.contains('open')).toBe(true);
  });

  test('works on a card with no initial classes', () => {
    const bare = document.createElement('div');
    toggle(bare);
    expect(bare.classList.contains('open')).toBe(true);
  });
});
