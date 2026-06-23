import {
  getCurrentPath,
  isActivePage,
  normalizePath,
  updateActiveLinks,
  buildNavHTML,
} from '../src/navigation.js';

describe('normalizePath', () => {
  it('returns "/" for empty string', () => {
    expect(normalizePath('')).toBe('/');
  });

  it('returns "/" for "/"', () => {
    expect(normalizePath('/')).toBe('/');
  });

  it('returns "/" for "/index.html"', () => {
    expect(normalizePath('/index.html')).toBe('/');
  });

  it('returns "/" for null/undefined', () => {
    expect(normalizePath(null)).toBe('/');
    expect(normalizePath(undefined)).toBe('/');
  });

  it('preserves other paths', () => {
    expect(normalizePath('/page2.html')).toBe('/page2.html');
  });

  it('strips trailing slashes from non-root paths', () => {
    expect(normalizePath('/about/')).toBe('/about');
    expect(normalizePath('/about///')).toBe('/about');
  });

  it('returns "/" for paths consisting only of slashes', () => {
    expect(normalizePath('///')).toBe('/');
  });
});

describe('isActivePage', () => {
  it('matches identical paths', () => {
    expect(isActivePage('/page2.html', '/page2.html')).toBe(true);
  });

  it('matches "/" and "/index.html" as equivalent', () => {
    expect(isActivePage('/', '/index.html')).toBe(true);
    expect(isActivePage('/index.html', '/')).toBe(true);
  });

  it('does not match different paths', () => {
    expect(isActivePage('/page2.html', '/')).toBe(false);
    expect(isActivePage('/', '/page2.html')).toBe(false);
  });

  it('handles trailing slashes', () => {
    expect(isActivePage('/about/', '/about')).toBe(true);
  });
});

describe('getCurrentPath', () => {
  it('returns the pathname from a location object', () => {
    const location = { pathname: '/page2.html' };
    expect(getCurrentPath(location)).toBe('/page2.html');
  });

  it('returns root path', () => {
    const location = { pathname: '/' };
    expect(getCurrentPath(location)).toBe('/');
  });
});

describe('updateActiveLinks', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('nav');
    container.innerHTML = `
      <a href="/">Home</a>
      <a href="/page2.html">Other page</a>
    `;
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.removeChild(container);
  });

  it('sets aria-current on the active link for root path', () => {
    const links = container.querySelectorAll('a');
    updateActiveLinks(links, '/');

    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].hasAttribute('aria-current')).toBe(false);
  });

  it('sets aria-current on page2 when on page2', () => {
    const links = container.querySelectorAll('a');
    updateActiveLinks(links, '/page2.html');

    expect(links[0].hasAttribute('aria-current')).toBe(false);
    expect(links[1].getAttribute('aria-current')).toBe('page');
  });

  it('removes aria-current from previously active links', () => {
    const links = container.querySelectorAll('a');
    links[0].setAttribute('aria-current', 'page');
    links[1].setAttribute('aria-current', 'page');

    updateActiveLinks(links, '/page2.html');

    expect(links[0].hasAttribute('aria-current')).toBe(false);
    expect(links[1].getAttribute('aria-current')).toBe('page');
  });

  it('works with /index.html as current path', () => {
    const links = container.querySelectorAll('a');
    updateActiveLinks(links, '/index.html');

    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].hasAttribute('aria-current')).toBe(false);
  });
});

describe('buildNavHTML', () => {
  const pages = [
    { href: '/', label: 'Home' },
    { href: '/page2.html', label: 'Other page' },
  ];

  it('builds nav with correct active state for root', () => {
    const html = buildNavHTML(pages, '/');
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('>Home</a>');
    expect(html).toContain('>Other page</a>');

    const doc = new DOMParser().parseFromString(html, 'text/html');
    const links = doc.querySelectorAll('a');
    expect(links[0].getAttribute('aria-current')).toBe('page');
    expect(links[1].hasAttribute('aria-current')).toBe(false);
  });

  it('builds nav with correct active state for page2', () => {
    const html = buildNavHTML(pages, '/page2.html');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const links = doc.querySelectorAll('a');
    expect(links[0].hasAttribute('aria-current')).toBe(false);
    expect(links[1].getAttribute('aria-current')).toBe('page');
  });

  it('includes correct href attributes', () => {
    const html = buildNavHTML(pages, '/');
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/page2.html"');
  });

  it('wraps links in a nav element', () => {
    const html = buildNavHTML(pages, '/');
    expect(html).toMatch(/^<nav>/);
    expect(html).toMatch(/<\/nav>$/);
  });
});
