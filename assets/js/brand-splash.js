(() => {
  const splash = document.querySelector('.brand-splash');
  const artwork = document.querySelector('#brand-splash-art');
  if (!splash || !artwork || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  splash.append(artwork.content.cloneNode(true));
  splash.hidden = false;
  const finishSequence = () => splash.classList.add('is-finishing');
  const finishFallback = setTimeout(finishSequence, 5600);
  const removalFallback = setTimeout(() => splash.remove(), 9000);

  splash.addEventListener('animationend', (event) => {
    if (event.animationName === 'brand-horse-finish') {
      clearTimeout(finishFallback);
      finishSequence();
    }

    if (event.target === splash && event.animationName === 'brand-splash-exit') {
      clearTimeout(removalFallback);
      splash.remove();
    }
  });
})();
