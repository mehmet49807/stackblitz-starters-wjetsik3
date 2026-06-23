/**
 * Greeting utilities for generating welcome messages.
 */

/**
 * Returns a greeting string for the given name.
 * @param {string} [name] - Optional name to greet.
 * @returns {string}
 */
export function greet(name) {
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return 'Hello!';
  }
  return `Hello, ${name.trim()}!`;
}

/**
 * Returns a time-based greeting (morning/afternoon/evening).
 * @param {number} hour - The current hour (0-23).
 * @returns {string}
 */
export function getTimeGreeting(hour) {
  if (typeof hour !== 'number' || !Number.isFinite(hour) || hour < 0 || hour > 23) {
    return 'Hello!';
  }
  if (hour < 12) {
    return 'Good morning!';
  }
  if (hour < 18) {
    return 'Good afternoon!';
  }
  return 'Good evening!';
}

/**
 * Generates a full greeting combining time-based and name-based greetings.
 * @param {number} hour - The current hour (0-23).
 * @param {string} [name] - Optional name.
 * @returns {string}
 */
export function getFullGreeting(hour, name) {
  const timeGreeting = getTimeGreeting(hour);
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return timeGreeting;
  }
  const base = timeGreeting.replace('!', '');
  return `${base}, ${name.trim()}!`;
}
