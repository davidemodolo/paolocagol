// Show form feedback based on URL params (?sent=1 or ?error=1)
document.addEventListener('DOMContentLoaded', () => {
  const params  = new URLSearchParams(location.search);
  const notice  = document.getElementById('form-notice');
  const form    = document.getElementById('contact-form');

  if (params.get('sent') === '1' && notice) {
    notice.innerHTML = '<p class="form-notice success">Message sent - I\'ll get back to you soon.</p>';
    if (form) form.style.display = 'none';
  }

  if (params.get('error') === '1' && notice) {
    notice.innerHTML = '<p class="form-notice error">Please fill in all required fields.</p>';
  }
});
