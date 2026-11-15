for (const button of document.querySelectorAll<HTMLButtonElement>('[aria-controls="mainNav"], [aria-controls="documentNav"]')) {
  const nav = document.getElementById(button.getAttribute('aria-controls') ?? '');
  if (!nav) continue;
  const label = nav.id === 'documentNav' ? '章節選單' : '選單';
  const setOpen = (open: boolean) => {
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open && nav.id === 'mainNav');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', `${open ? '關閉' : '開啟'}${label}`);
  };
  button.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => setOpen(false));
}

const timers = new WeakMap<HTMLButtonElement, number>();
for (const button of document.querySelectorAll<HTMLButtonElement>('.copy-btn, .copy-command')) {
  button.addEventListener('click', async () => {
    const text = button.dataset.copy ?? button.nextElementSibling?.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = '已複製';
    } catch {
      button.textContent = '複製失敗';
    }
    window.clearTimeout(timers.get(button));
    timers.set(button, window.setTimeout(() => { button.textContent = '複製'; }, 1500));
  });
}

for (const image of document.querySelectorAll<HTMLImageElement>('.avatar img')) {
  const fallback = () => image.remove();
  if (image.complete && !image.naturalWidth) fallback();
  else image.addEventListener('error', fallback, { once: true });
}