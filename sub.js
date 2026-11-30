/* Subpages only: click a photo to view it full-size */
(() => {
  const lb = document.getElementById('lb'); if (!lb) return;
  const big = lb.querySelector('img'), cap = lb.querySelector('p');
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  document.querySelectorAll('.gallery img').forEach(i => i.addEventListener('click', () => {
    big.src = i.src; big.alt = i.alt; cap.textContent = i.alt; lb.hidden = false; document.body.style.overflow = 'hidden';
  }));
  lb.addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
