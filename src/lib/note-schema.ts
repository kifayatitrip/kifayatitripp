import { z } from 'zod';

export const NOTE_RECIPIENT = 'kifayatitrip@gmail.com';

export const noteSchema = z.object({
  message: z.string().trim().min(1, 'Please write a message.').max(5000, 'Please keep your note under 5,000 characters.'),
  website: z.string().max(0, 'Unable to send this note.').optional(),
});