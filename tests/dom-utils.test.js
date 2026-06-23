import {
  setTextContent,
  toggleClass,
  createElement,
  getTextContents,
  isVisible,
} from '../src/dom-utils.js';

describe('setTextContent', () => {
  beforeEach(() => {
    document.body.innerHTML = '<h1 id="title">Old Title</h1><p class="desc">Old desc</p>';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('sets text content by selector and returns true', () => {
    const result = setTextContent(document, '#title', 'New Title');
    expect(result).toBe(true);
    expect(document.querySelector('#title').textContent).toBe('New Title');
  });

  it('sets text content by class selector', () => {
    const result = setTextContent(document, '.desc', 'New description');
    expect(result).toBe(true);
    expect(document.querySelector('.desc').textContent).toBe('New description');
  });

  it('returns false if element not found', () => {
    const result = setTextContent(document, '#nonexistent', 'text');
    expect(result).toBe(false);
  });

  it('can set empty text content', () => {
    const result = setTextContent(document, '#title', '');
    expect(result).toBe(true);
    expect(document.querySelector('#title').textContent).toBe('');
  });
});

describe('toggleClass', () => {
  let element;

  beforeEach(() => {
    element = document.createElement('div');
  });

  it('adds a class and returns true', () => {
    const result = toggleClass(element, 'active');
    expect(result).toBe(true);
    expect(element.classList.contains('active')).toBe(true);
  });

  it('removes a class and returns false', () => {
    element.classList.add('active');
    const result = toggleClass(element, 'active');
    expect(result).toBe(false);
    expect(element.classList.contains('active')).toBe(false);
  });

  it('returns false for null element', () => {
    expect(toggleClass(null, 'active')).toBe(false);
  });

  it('returns false for empty className', () => {
    expect(toggleClass(element, '')).toBe(false);
  });

  it('returns false for null className', () => {
    expect(toggleClass(element, null)).toBe(false);
  });
});

describe('createElement', () => {
  it('creates an element with the given tag', () => {
    const el = createElement(document, 'div');
    expect(el.tagName).toBe('DIV');
  });

  it('sets attributes on the element', () => {
    const el = createElement(document, 'a', { href: '/page', class: 'link' });
    expect(el.getAttribute('href')).toBe('/page');
    expect(el.getAttribute('class')).toBe('link');
  });

  it('sets text content', () => {
    const el = createElement(document, 'span', {}, 'Hello');
    expect(el.textContent).toBe('Hello');
  });

  it('works with no attributes and text content', () => {
    const el = createElement(document, 'p', null, 'Paragraph');
    expect(el.tagName).toBe('P');
    expect(el.textContent).toBe('Paragraph');
  });

  it('works with attributes but no text content', () => {
    const el = createElement(document, 'input', { type: 'text', value: 'test' });
    expect(el.getAttribute('type')).toBe('text');
    expect(el.getAttribute('value')).toBe('test');
    expect(el.textContent).toBe('');
  });

  it('handles empty attributes object', () => {
    const el = createElement(document, 'div', {});
    expect(el.attributes.length).toBe(0);
  });
});

describe('getTextContents', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <ul>
        <li class="item">Item 1</li>
        <li class="item">Item 2</li>
        <li class="item">Item 3</li>
      </ul>
    `;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('returns text content of all matching elements', () => {
    const texts = getTextContents(document, '.item');
    expect(texts).toEqual(['Item 1', 'Item 2', 'Item 3']);
  });

  it('returns empty array for no matches', () => {
    const texts = getTextContents(document, '.nonexistent');
    expect(texts).toEqual([]);
  });

  it('works with tag selectors', () => {
    const texts = getTextContents(document, 'li');
    expect(texts).toHaveLength(3);
  });
});

describe('isVisible', () => {
  it('returns false for null element', () => {
    expect(isVisible(null)).toBe(false);
  });

  it('returns false for undefined element', () => {
    expect(isVisible(undefined)).toBe(false);
  });

  it('returns true for body element', () => {
    expect(isVisible(document.body)).toBe(true);
  });

  it('returns false for detached element (no offsetParent)', () => {
    const el = document.createElement('div');
    expect(isVisible(el)).toBe(false);
  });
});
