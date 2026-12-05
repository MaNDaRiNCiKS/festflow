import { ConvexError } from 'convex/values';

export const errorText = (e: unknown) => (e instanceof ConvexError ? String(e.data) : 'Помилка');
