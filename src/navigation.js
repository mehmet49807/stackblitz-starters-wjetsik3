/**
 * Navigation utilities for managing page links and active states.
 */

/**
 * Returns the current page path from the window location.
 * @param {Location} location - The window.location object.
 * @returns {string} The pathname.
 */
export function getCurrentPath(location) {
  return location.pathname;
}

/**
 * Determines if a given href matches the current path.
 * Treats '/' and '/index.html' as equivalent.
 * @param {string} href - The link href to check.
 * @param {string} currentPath - The current page path.
 * @returns {boolean}
 */
export function isActivePage(href, currentPath) {
  const normalizedHref = normalizePath(href);
  const normalizedCurrent = normalizePath(currentPath);
  return normalizedHref === normalizedCurrent;
}

/**
 * Normalizes a path so that '/', '/index.html', and '' all map to '/'.
 * Strips trailing slashes from non-root paths.
 * @param {string} path
 * @returns {string}
 */
export function normalizePath(path) {
  if (!path || path === '/' || path === '/index.html') {
    return '/';
  }
  return path.replace(/\/+$/, '') || '/';
}

/**
 * Updates aria-current attributes on nav links based on the current path.
 * @param {NodeList|Array} links - The navigation link elements.
 * @param {string} currentPath - The current page path.
 */
export function updateActiveLinks(links, currentPath) {
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (isActivePage(href, currentPath)) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * Builds a navigation HTML string from a list of page descriptors.
 * @param {Array<{href: string, label: string}>} pages
 * @param {string} currentPath
 * @returns {string}
 */
export function buildNavHTML(pages, currentPath) {
  const links = pages
    .map((page) => {
      const ariaCurrent = isActivePage(page.href, currentPath)
        ? ' aria-current="page"'
        : '';
      return `<a href="${page.href}"${ariaCurrent}>${page.label}</a>`;
    })
    .join('\n      ');
  return `<nav>\n      ${links}\n    </nav>`;
}
