document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();
  const rules = {
    name: v => v.length >= 2 || 'Enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    subject: v => v.length >= 3 || 'Enter a subject (3 or more characters).',
    message: v => v.length >= 10 || 'Write at least 10 characters.'
  };
  let ok = true;
  for (const id in rules) {
    const field = document.getElementById(id), result = rules[id](field.value.trim());
    document.getElementById(id + '-e').textContent = result === true ? '' : result;
    field.setAttribute('aria-invalid', result !== true);
    if (result !== true) ok = false;
  }
  const status = document.getElementById('status');
  status.className = ok ? '' : 'err';
  status.textContent = ok ? 'Your form is valid. This is a demo, so nothing was sent.' : 'Please fix the errors above.';
  if (ok) this.reset();
});
