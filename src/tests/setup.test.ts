import { describe, it, expect } from 'vitest';

describe('Vitest Setup', () => {
  it('should run basic test', () => {
    expect(true).toBe(true);
  });

  it('should have localStorage available', () => {
    localStorage.setItem('test', 'value');
    expect(localStorage.getItem('test')).toBe('value');
    localStorage.clear();
  });

  it('should have window.matchMedia mocked', () => {
    const media = window.matchMedia('(min-width: 768px)');
    expect(media).toBeDefined();
    expect(media.matches).toBe(false);
  });
});
