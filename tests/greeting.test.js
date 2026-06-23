import { greet, getTimeGreeting, getFullGreeting } from '../src/greeting.js';

describe('greet', () => {
  it('returns "Hello!" with no arguments', () => {
    expect(greet()).toBe('Hello!');
  });

  it('returns "Hello!" for empty string', () => {
    expect(greet('')).toBe('Hello!');
  });

  it('returns "Hello!" for whitespace-only string', () => {
    expect(greet('   ')).toBe('Hello!');
  });

  it('returns "Hello!" for non-string values', () => {
    expect(greet(42)).toBe('Hello!');
    expect(greet(null)).toBe('Hello!');
    expect(greet(undefined)).toBe('Hello!');
    expect(greet(true)).toBe('Hello!');
  });

  it('greets a named user', () => {
    expect(greet('World')).toBe('Hello, World!');
  });

  it('trims whitespace from the name', () => {
    expect(greet('  Alice  ')).toBe('Hello, Alice!');
  });
});

describe('getTimeGreeting', () => {
  it('returns "Good morning!" for hours 0-11', () => {
    expect(getTimeGreeting(0)).toBe('Good morning!');
    expect(getTimeGreeting(6)).toBe('Good morning!');
    expect(getTimeGreeting(11)).toBe('Good morning!');
  });

  it('returns "Good afternoon!" for hours 12-17', () => {
    expect(getTimeGreeting(12)).toBe('Good afternoon!');
    expect(getTimeGreeting(15)).toBe('Good afternoon!');
    expect(getTimeGreeting(17)).toBe('Good afternoon!');
  });

  it('returns "Good evening!" for hours 18-23', () => {
    expect(getTimeGreeting(18)).toBe('Good evening!');
    expect(getTimeGreeting(21)).toBe('Good evening!');
    expect(getTimeGreeting(23)).toBe('Good evening!');
  });

  it('returns "Hello!" for invalid hours', () => {
    expect(getTimeGreeting(-1)).toBe('Hello!');
    expect(getTimeGreeting(24)).toBe('Hello!');
    expect(getTimeGreeting(NaN)).toBe('Hello!');
    expect(getTimeGreeting('noon')).toBe('Hello!');
    expect(getTimeGreeting(null)).toBe('Hello!');
  });
});

describe('getFullGreeting', () => {
  it('returns time greeting without a name', () => {
    expect(getFullGreeting(9)).toBe('Good morning!');
    expect(getFullGreeting(14)).toBe('Good afternoon!');
    expect(getFullGreeting(20)).toBe('Good evening!');
  });

  it('returns time greeting for empty/whitespace name', () => {
    expect(getFullGreeting(9, '')).toBe('Good morning!');
    expect(getFullGreeting(9, '   ')).toBe('Good morning!');
  });

  it('returns time greeting for non-string name', () => {
    expect(getFullGreeting(9, 42)).toBe('Good morning!');
    expect(getFullGreeting(9, null)).toBe('Good morning!');
  });

  it('combines time greeting with a name', () => {
    expect(getFullGreeting(9, 'Alice')).toBe('Good morning, Alice!');
    expect(getFullGreeting(14, 'Bob')).toBe('Good afternoon, Bob!');
    expect(getFullGreeting(20, 'Charlie')).toBe('Good evening, Charlie!');
  });

  it('trims name whitespace', () => {
    expect(getFullGreeting(9, '  Alice  ')).toBe('Good morning, Alice!');
  });
});
