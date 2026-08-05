function toggle(card) {
  card.classList.toggle('open');
}

if (typeof module !== 'undefined') {
  module.exports = { toggle };
}
