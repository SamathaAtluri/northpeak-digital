/* ==========================================================================
   NorthPeak Digital — script.js
   1. Mobile nav toggle
   2. Smooth-scroll close on link click
   3. Contact form client-side validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  const closeNav = () => {
    mainNav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  /* Close mobile menu after a nav link is tapped */
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  /* ---------- 2. Contact form validation ---------- */
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  const fields = {
    name: {
      input: document.getElementById('name'),
      validate: (value) => value.trim().length >= 2,
      message: 'Please enter your full name (min. 2 characters).'
    },
    email: {
      input: document.getElementById('email'),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: 'Please enter a valid email address.'
    },
    budget: {
      input: document.getElementById('budget'),
      validate: (value) => value !== '',
      message: 'Please select a budget range.'
    },
    message: {
      input: document.getElementById('message'),
      validate: (value) => value.trim().length >= 10,
      message: 'Please add a few more details (min. 10 characters).'
    }
  };

  const setFieldError = (key, show) => {
    const { input, message } = fields[key];
    const group = input.closest('.form-group');
    const errorEl = document.getElementById(`${key}-error`);

    if (show) {
      group.classList.add('has-error');
      if (errorEl) errorEl.textContent = message;
    } else {
      group.classList.remove('has-error');
      if (errorEl) errorEl.textContent = '';
    }
  };

  const validateField = (key) => {
    const isValid = fields[key].validate(fields[key].input.value);
    setFieldError(key, !isValid);
    return isValid;
  };

  /* Validate on blur for immediate feedback */
  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const allValid = results.every(Boolean);

    if (!allValid) {
      statusEl.textContent = 'Please fix the highlighted fields and try again.';
      statusEl.className = 'form-status error';

      const firstInvalidKey = Object.keys(fields).find(
        (key) => !fields[key].validate(fields[key].input.value)
      );
      if (firstInvalidKey) fields[firstInvalidKey].input.focus();
      return;
    }

    /* No backend in this assignment — simulate a successful submission */
    statusEl.textContent = "Thanks! Your message is on its way — we'll reply within one business day.";
    statusEl.className = 'form-status success';
    form.reset();

    Object.keys(fields).forEach((key) => setFieldError(key, false));
  });

});
