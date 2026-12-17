const items = Array.from(document.querySelectorAll('.accordion .item'));

items.forEach(item => {
  const header = item.querySelector('.header');
  const panel = item.querySelector('.content');

  header.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');

    items.forEach(other => {
      other.classList.remove('open');
      other.querySelector('.header').setAttribute('aria-expanded', 'false');
      other.querySelector('.content').setAttribute('aria-hidden', 'true');
    });

    if (!wasOpen) {
      item.classList.add('open');
      header.setAttribute('aria-expanded', 'true');
      panel.setAttribute('aria-hidden', 'false');
    }
  });
});
