// Sign-up button for the demo shop.
function signupMessage(email) {
  const e = String(email || '').trim();
  if (!e.includes('@')) return 'Please type your email.';
  return 'Thanks! We will write to ' + e + '.';
}

function wire(doc) {
  const button = doc.getElementById('signup');
  if (!button) return false;
  button.addEventListener('click', (event) => {
    // The button sits in a form: stop the page from reloading and wiping the message.
    if (event && event.preventDefault) event.preventDefault();
    doc.getElementById('msg').textContent = signupMessage(doc.getElementById('email').value);
  });
  return true;
}

if (typeof document !== 'undefined') wire(document);
if (typeof module !== 'undefined') module.exports = { signupMessage, wire };
