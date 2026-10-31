import { describe, expect, it, beforeEach } from 'vitest';
import { rememberDestination, takeDestination } from './session';

// session.ts is browser code, so give the test a stand-in for sessionStorage.
const store = new Map<string, string>();
(globalThis as unknown as { sessionStorage: unknown }).sessionStorage = {
  setItem: (key: string, value: string) => store.set(key, value),
  getItem: (key: string) => store.get(key) ?? null,
  removeItem: (key: string) => {
    store.delete(key);
  },
};

describe('where sign-in sends you back to', () => {
  beforeEach(() => store.clear());

  it('returns the protected page that was remembered, and only once', () => {
    rememberDestination('/notes');
    expect(takeDestination()).toBe('/notes');
    expect(takeDestination()).toBe('/');
  });

  it('refuses to send anyone off-site', () => {
    rememberDestination('https://not-kifayati.example/phishing');
    expect(takeDestination()).toBe('/');
  });
});
