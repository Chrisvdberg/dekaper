(() => {
  const lb = document.querySelector('.lb');
  if (lb && lb.showModal) {
    const im = lb.querySelector('img');
    document.addEventListener('click', e => {
      const a = e.target.closest('a.zoom');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const src = a.querySelector('img');
      im.src = a.href; im.alt = src ? src.alt : '';
      lb.showModal();
    });
    lb.addEventListener('click', e => { if (e.target !== im) lb.close(); });
    lb.addEventListener('close', () => { im.removeAttribute('src'); });
  }
  document.querySelectorAll('a.m[data-u]').forEach(a => {
    const m = a.dataset.u + '@' + a.dataset.d;
    a.href = 'mailto:' + m; a.textContent = m;
  });
})();
