(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');
  const contactFields = [
    document.querySelector('#contact-name'),
    document.querySelector('#contact-email'),
    document.querySelector('#contact-message'),
  ];

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    themeButton.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    themeButton.title = `Switch to ${nextTheme} theme`;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f6f7fb' : '#0b1020';
    try {
      localStorage.setItem('mosab-portfolio-theme', theme);
    } catch {
      // Theme switching still works for this visit when storage is unavailable.
    }
  };

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('mosab-portfolio-theme');
  } catch {
    // Use the default dark theme when storage is unavailable.
  }
  setTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeButton.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  const closeMenu = ({ returnFocus = false } = {}) => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.dataset.open = 'false';
    if (returnFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.dataset.open = String(!isOpen);
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('click', (event) => {
    if (menuButton.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactFields[1].value = contactFields[1].value.trim();
    if (!contactForm.reportValidity()) return;

    const emptyField = contactFields.find((field) => !field.value.trim());
    if (emptyField) {
      emptyField.setAttribute('aria-invalid', 'true');
      formStatus.textContent = `Please enter a non-empty ${emptyField.name}.`;
      emptyField.focus();
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get('name')).trim();
    const email = String(formData.get('email')).trim();
    const message = String(formData.get('message')).trim();
    if (!name || !email || !message) return;

    contactFields.forEach((field) => field.removeAttribute('aria-invalid'));

    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;
    const mailto = `mailto:monasarm242@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = 'Your email app should open with a draft. This site did not send a message.';
    window.location.href = mailto;
  });

  contactFields.forEach((field) => {
    field.addEventListener('input', () => field.removeAttribute('aria-invalid'));
  });

  const year = document.querySelector('#current-year');
  year.textContent = String(new Date().getFullYear());
})();
