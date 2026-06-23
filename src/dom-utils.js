/**
 * DOM utility helpers.
 */

/**
 * Sets the text content of an element selected by a CSS selector.
 * @param {Document} doc - The document object.
 * @param {string} selector - CSS selector.
 * @param {string} text - Text content to set.
 * @returns {boolean} True if the element was found and updated.
 */
export function setTextContent(doc, selector, text) {
  const el = doc.querySelector(selector);
  if (!el) {
    return false;
  }
  el.textContent = text;
  return true;
}

/**
 * Toggles a CSS class on an element.
 * @param {Element} element - The DOM element.
 * @param {string} className - The class to toggle.
 * @returns {boolean} Whether the class is now present.
 */
export function toggleClass(element, className) {
  if (!element || !className) {
    return false;
  }
  return element.classList.toggle(className);
}

/**
 * Creates an element with optional attributes and text content.
 * @param {Document} doc - The document object.
 * @param {string} tag - The tag name.
 * @param {Object} [attributes] - Key-value pairs for attributes.
 * @param {string} [textContent] - Optional text content.
 * @returns {Element}
 */
export function createElement(doc, tag, attributes, textContent) {
  const el = doc.createElement(tag);
  if (attributes && typeof attributes === 'object') {
    Object.entries(attributes).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
  }
  if (textContent !== undefined && textContent !== null) {
    el.textContent = textContent;
  }
  return el;
}

/**
 * Returns an array of text content from all elements matching a selector.
 * @param {Document} doc - The document object.
 * @param {string} selector - CSS selector.
 * @returns {string[]}
 */
export function getTextContents(doc, selector) {
  const elements = doc.querySelectorAll(selector);
  return Array.from(elements).map((el) => el.textContent);
}

/**
 * Checks if an element is visible (has offsetParent or is the body).
 * @param {Element} element
 * @returns {boolean}
 */
export function isVisible(element) {
  if (!element) {
    return false;
  }
  return element.offsetParent !== null || element.tagName === 'BODY';
}
