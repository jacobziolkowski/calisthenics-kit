const fs = require('fs');
const path = require('path');

beforeAll(() => {
  const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
  document.open();
  document.write(html);
  document.close();
});

describe('Week grid structure', () => {
  test('renders exactly 7 day cards', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    expect(cards).toHaveLength(7);
  });

  test('first card is Monday Push', () => {
    const first = document.querySelector('.week-grid .day-card');
    expect(first.querySelector('.day-tag').textContent).toBe('Mon');
    expect(first.querySelector('.day-name').textContent).toBe('Push');
  });

  test('last card is Sunday Full Rest', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    const last = cards[cards.length - 1];
    expect(last.querySelector('.day-tag').textContent).toBe('Sun');
    expect(last.querySelector('.day-name').textContent).toBe('Full Rest');
  });

  test('Sunday card has no onclick handler', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    const sunday = cards[cards.length - 1];
    expect(sunday.getAttribute('onclick')).toBeNull();
  });

  test('Wednesday and Sunday are rest days', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    expect(cards[2].classList.contains('rest-day')).toBe(true);
    expect(cards[6].classList.contains('rest-day')).toBe(true);
  });

  test('training days (Mon, Tue, Thu, Fri, Sat) are not rest days', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    [0, 1, 3, 4, 5].forEach(i => {
      expect(cards[i].classList.contains('rest-day')).toBe(false);
    });
  });

  test('all training day cards have an exercises section', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    [0, 1, 3, 4, 5].forEach(i => {
      expect(cards[i].querySelector('.exercises')).not.toBeNull();
    });
  });

  test('no day card starts in the open state', () => {
    document.querySelectorAll('.week-grid .day-card').forEach(card => {
      expect(card.classList.contains('open')).toBe(false);
    });
  });
});

describe('Header stats', () => {
  test('displays 3 stat chips', () => {
    expect(document.querySelectorAll('.stat-chip')).toHaveLength(3);
  });

  test('first stat shows 4 training days', () => {
    const chips = document.querySelectorAll('.stat-chip');
    expect(chips[0].querySelector('.stat-val').textContent).toBe('4');
  });

  test('second stat shows 3 rest/active days', () => {
    const chips = document.querySelectorAll('.stat-chip');
    expect(chips[1].querySelector('.stat-val').textContent).toBe('3');
  });
});

describe('Day type badges', () => {
  test('Monday has push badge', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    expect(cards[0].querySelector('.badge-push')).not.toBeNull();
  });

  test('Tuesday has pull badge', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    expect(cards[1].querySelector('.badge-pull')).not.toBeNull();
  });

  test('Thursday has legs badge', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    expect(cards[3].querySelector('.badge-legs')).not.toBeNull();
  });

  test('Friday has core badge', () => {
    const cards = document.querySelectorAll('.week-grid .day-card');
    expect(cards[4].querySelector('.badge-core')).not.toBeNull();
  });
});
