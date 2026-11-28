(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const headerClock = document.getElementById('header-clock');
  const mainClock = document.getElementById('main-clock');
  const mainDate = document.getElementById('main-date');
  const tzLabel = document.getElementById('tz-label');
  const yearEl = document.getElementById('year');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  const toast = document.getElementById('toast');

  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('visible');
    }, 2200);
  }

  function applyTheme(theme, persist = false) {
    root.setAttribute('data-theme', theme);
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
    if (persist) {
      try {
        localStorage.setItem('theme', theme);
      } catch (e) {}
    }
  }

  function toggleTheme() {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  }

  // Sync initial label
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  document.addEventListener('keydown', (event) => {
    const tag = event.target && event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.key.toLowerCase() === 't') {
      toggleTheme();
    }
  });

  // Live clock
  function updateClock() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const shortTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const dateStr = now.toLocaleDateString([], {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    if (mainClock) mainClock.textContent = timeStr;
    if (headerClock) headerClock.textContent = shortTime;
    if (mainDate) mainDate.textContent = dateStr;
    if (yearEl) yearEl.textContent = String(now.getFullYear());

    if (tzLabel) {
      const offsetMinutes = -now.getTimezoneOffset();
      const sign = offsetMinutes >= 0 ? '+' : '-';
      const hours = Math.floor(Math.abs(offsetMinutes) / 60);
      const mins = Math.abs(offsetMinutes) % 60;
      tzLabel.textContent = mins ? `UTC${sign}${hours}:${String(mins).padStart(2, '0')}` : `UTC${sign}${hours}`;
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  // Copy email action
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || '';
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copied!';
        showToast(`Copied ${email}`);
        window.setTimeout(() => {
          if (copyEmailLabel) copyEmailLabel.textContent = 'Copy email';
        }, 2000);
      } catch (e) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Subtle pointer sheen on bento cards
  const cards = document.querySelectorAll('.card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
})();
