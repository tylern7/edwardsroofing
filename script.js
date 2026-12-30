document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('.acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = document.getElementById(btn.getAttribute('aria-controls') || '');
      if (panel) panel.hidden = expanded;
    });
  });

  const form = document.querySelector('form[data-quote-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const lines = [];
      for (const [k, v] of fd.entries()) {
        if (String(v).trim()) lines.push(k + ': ' + String(v).trim());
      }
      const subject = encodeURIComponent('Website Estimate Request - Edwards Roofing');
      const body = encodeURIComponent(lines.join('\n'));
      window.location.href = 'mailto:Mark@Edwardsroofing.ca?subject=' + subject + '&body=' + body;
      const status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'Opening your email app addressed to Mark@Edwardsroofing.ca. You can also call us directly.';
        status.hidden = false;
      }
    });
  }
});
