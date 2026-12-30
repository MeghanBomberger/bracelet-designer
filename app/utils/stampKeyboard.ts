import type { Stamp } from '@/utils/types/stamp.types';

export type StampKeyAction =
  | { type: 'add-space' }
  | { type: 'remove-stamp' }
  | { type: 'previous-set' }
  | { type: 'next-set' }
  | { type: 'add-stamp'; stamp: Stamp };

export interface StampKeyEvent {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
}

export function getStampKeyAction(
  event: StampKeyEvent,
  stampSet: Record<string, Stamp> | undefined
): StampKeyAction | null {
  // Do not turn browser/OS shortcuts (Ctrl+C, Cmd+R, ...) into stamps.
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return null;
  }

  switch (event.key) {
    case ' ':
      return { type: 'add-space' };
    case 'Backspace':
      return { type: 'remove-stamp' };
    case 'ArrowLeft':
      return { type: 'previous-set' };
    case 'ArrowRight':
      return { type: 'next-set' };
    default:
      break;
  }

  if (!stampSet) {
    return null;
  }

  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  const match = Object.values(stampSet).find(
    (stamp) => stamp.text === event.key || stamp.text.toLowerCase() === key
  );

  return match ? { type: 'add-stamp', stamp: match } : null;
}
