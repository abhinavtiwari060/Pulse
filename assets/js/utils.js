export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function formatTime(value) {
  return value;
}

export function renderRichText(text) {
  const escaped = escapeHtml(text);
  return escaped
    .replace(/(#\w+)/g, '<span class="text-gradient">$1</span>')
    .replace(/(@\w+)/g, '<span class="text-primary fw-semibold">$1</span>');
}

export function showToast(message, type = 'info') {
  const stack = document.querySelector('.toast-stack') || createToastStack();
  const item = document.createElement('div');
  item.className = `toast-item alert-${type}`;
  item.innerHTML = `<div class="fw-semibold">${escapeHtml(message)}</div>`;
  stack.appendChild(item);
  setTimeout(() => item.remove(), 2400);
}

function createToastStack() {
  const stack = document.createElement('div');
  stack.className = 'toast-stack';
  document.body.appendChild(stack);
  return stack;
}
