const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/page2.html', label: 'Other page' },
];

export function renderNavigation() {
  const currentPath = window.location.pathname;
  const nav = document.createElement('nav');

  NAV_LINKS.forEach(({ href, label }) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;

    const isCurrentPage =
      href === currentPath ||
      (href === '/' && (currentPath === '/index.html' || currentPath === ''));

    if (isCurrentPage) {
      a.setAttribute('aria-current', 'page');
    }

    nav.appendChild(a);
  });

  return nav;
}

export function injectNavigation() {
  const nav = renderNavigation();
  document.body.prepend(nav);
}
