(function () {
  const THEME_KEY = 'dothqc-theme';

  // 1. Theme Toggle
  const toggleBtn = document.getElementById('theme-toggle');
  function syncToggleState(theme) {
    if (!toggleBtn) return;
    const isDark = theme === 'dark';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  syncToggleState(document.documentElement.dataset.theme || 'light');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      syncToggleState(next);
      document.dispatchEvent(new CustomEvent('dothqc:theme-change', { detail: { theme: next } }));
    });
  }

  // 2. Copy-code buttons
  document.querySelectorAll('.copy-code-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const block = btn.closest('.code-block');
      if (!block) return;
      const codeEl = block.querySelector('pre code');
      if (!codeEl) return;

      // Clone so we can strip optional line-number spans if ever enabled
      const clone = codeEl.cloneNode(true);
      clone.querySelectorAll('.ln, .lnt').forEach(function (el) {
        el.remove();
      });
      const text = clone.innerText.replace(/\n$/, '');

      if (!navigator.clipboard || !navigator.clipboard.writeText) return;
      navigator.clipboard.writeText(text).then(function () {
        const original = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        window.setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('is-copied');
        }, 2000);
      });
    });
  });
})();
