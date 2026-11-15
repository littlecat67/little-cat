const field = document.querySelector<HTMLInputElement>('#commandSearch');
const empty = document.getElementById('noResults');
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-command]'), card => ({
  card,
  text: (card.textContent ?? '').toLocaleLowerCase('zh-TW'),
}));

function filterCommands() {
  if (!field) return;
  const terms = field.value.trim().toLocaleLowerCase('zh-TW').split(/\s+/);
  let any = false;
  for (const { card, text } of cards) {
    const matches = terms.every(term => text.includes(term));
    card.hidden = !matches;
    any ||= matches;
  }
  if (empty) empty.hidden = any;
}

field?.addEventListener('input', filterCommands);
window.addEventListener('pageshow', filterCommands);