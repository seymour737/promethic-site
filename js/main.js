/* promethic.co.za: small extras. The page works without this file. */
(() => {
  // 1. Icons and screenshots that haven't been added yet: remove the broken
  //    image so the placeholder (initials or the client's name) shows instead.
  const showPlaceholder = (img) => {
    const holder = img.closest('[data-fallback]');
    if (!holder) return;
    holder.classList.add('is-missing');
    img.remove();
  };

  document.addEventListener('error', (event) => {
    if (event.target instanceof HTMLImageElement) showPlaceholder(event.target);
  }, true);

  // Images that already failed before this script ran
  document.querySelectorAll('[data-fallback] img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) showPlaceholder(img);
  });

  // 2. Copy email button. Hidden unless the browser can copy (needs HTTPS).
  const button = document.querySelector('[data-copy]');
  const status = document.querySelector('[data-copy-status]');
  if (button && status && navigator.clipboard && window.isSecureContext) {
    let timer;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        status.textContent = 'Email address copied.';
      } catch {
        status.textContent = 'Couldn’t copy. Select the address above and copy it.';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 5000);
    });
  }

  // 3. Keep the footer year current
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
