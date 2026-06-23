window.addEventListener('error', function (event) {
  if (event.target && (event.target.tagName === 'LINK' || event.target.tagName === 'SCRIPT' || event.target.tagName === 'IMG')) {
    var src = event.target.src || event.target.href;
    console.error('Failed to load resource: ' + src);
    showError('Failed to load resource: ' + src);
    return;
  }
  console.error('Uncaught error:', event.message, 'at', event.filename + ':' + event.lineno + ':' + event.colno);
  showError('Unexpected error: ' + event.message);
}, true);

window.addEventListener('unhandledrejection', function (event) {
  var reason = event.reason instanceof Error ? event.reason.message : String(event.reason);
  console.error('Unhandled promise rejection:', reason);
  showError('Async error: ' + reason);
});

function showError(message) {
  var banner = document.getElementById('error-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'error-banner';
    banner.setAttribute('role', 'alert');
    banner.style.cssText =
      'position:fixed;bottom:0;left:0;right:0;padding:0.75rem 1rem;' +
      'background:#b91c1c;color:#fff;font-family:system-ui,sans-serif;' +
      'font-size:0.875rem;z-index:9999;display:flex;flex-direction:column;gap:0.25rem;';
    document.body.appendChild(banner);
  }
  var entry = document.createElement('div');
  entry.textContent = message;
  banner.appendChild(entry);
}

console.log('Hello!');
