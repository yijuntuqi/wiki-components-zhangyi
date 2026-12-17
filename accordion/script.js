document.querySelectorAll('.accordion .header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');

    // 先关闭所有面板
    document.querySelectorAll('.accordion .item').forEach(i => i.classList.remove('open'));

    // 如果原来没开，就打开当前
    if (!isOpen) item.classList.add('open');
  });
});