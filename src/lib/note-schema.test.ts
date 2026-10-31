import { describe, expect, it } from 'vitest';
import { NOTE_RECIPIENT, noteSchema } from './note-schema';

describe('visitor notes', () => {
  it('fixes the recipient to the owner requested by the user', () => {
    expect(NOTE_RECIPIENT).toBe('kifayatitrip@gmail.com');
  });
  it('rejects empty messages', () => {
    expect(noteSchema.safeParse({ message: '   ' }).success).toBe(false);
  });
  it('accepts and trims a visitor message', () => {
    expect(noteSchema.parse({ message: ' Hello Kifayati Trip ' }).message).toBe('Hello Kifayati Trip');
  });
});