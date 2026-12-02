const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { signupMessage, wire } = require('../app.js');

// A tiny stand-in for the page: the elements index.html really has.
function pageFromHtml() {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const els = {};
  for (const m of html.matchAll(/id="([^"]+)"/g)) {
    const handlers = {};
    els[m[1]] = { id: m[1], value: '', textContent: '', addEventListener: (ev, fn) => { handlers[ev] = fn; }, click: () => { const ev = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }; if (handlers.click) handlers.click(ev); return ev; } };
  }
  return { getElementById: (id) => els[id] || null, els };
}

test('the message thanks the person', () => {
  assert.strictEqual(signupMessage('a@b.co'), 'Thanks! We will write to a@b.co.');
  assert.strictEqual(signupMessage(''), 'Please type your email.');
});

test('tapping Sign up shows the message', () => {
  const doc = pageFromHtml();
  assert.ok(wire(doc), 'the Sign up button on the page is found');
  doc.els.email.value = 'a@b.co';
  doc.els.signup.click();
  assert.strictEqual(doc.els.msg.textContent, 'Thanks! We will write to a@b.co.');
});

test('tapping Sign up does not reload the page', () => {
  const doc = pageFromHtml();
  wire(doc);
  doc.els.email.value = 'a@b.co';
  const ev = doc.els.signup.click();
  assert.ok(ev.defaultPrevented, 'the form must not be sent, or the page reloads and the thank-you vanishes');
});
