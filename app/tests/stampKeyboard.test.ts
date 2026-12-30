import assert from 'node:assert/strict';
import test from 'node:test';

import { getStampKeyAction } from '../utils/stampKeyboard';

const lollipop = {
  a: { id: 25, symbol: 'lollipop-a.svg', text: 'a', type: 'uppercase,alphanumeric', size_mm: 4.0 },
  b: { id: 26, symbol: 'lollipop-b.svg', text: 'b', type: 'uppercase,alphanumeric', size_mm: 4.0 },
  '&': { id: 51, symbol: 'lollipop-&.svg', text: '&', type: 'symbol', size_mm: 4.0 },
} as const;

test('lowercase and uppercase letters select the same stamp', () => {
  const lower = getStampKeyAction({ key: 'a' }, lollipop as any);
  const upper = getStampKeyAction({ key: 'A' }, lollipop as any);

  assert.equal(lower?.type, 'add-stamp');
  assert.equal(upper?.type, 'add-stamp');
  assert.equal((lower as any).stamp.text, 'a');
  assert.equal((upper as any).stamp.text, 'a');
});

test('symbols and special keys map to their actions', () => {
  assert.equal((getStampKeyAction({ key: '&' }, lollipop as any) as any)?.stamp.text, '&');
  assert.deepEqual(getStampKeyAction({ key: ' ' }, lollipop as any), { type: 'add-space' });
  assert.deepEqual(getStampKeyAction({ key: 'Backspace' }, lollipop as any), { type: 'remove-stamp' });
  assert.deepEqual(getStampKeyAction({ key: 'ArrowLeft' }, lollipop as any), { type: 'previous-set' });
  assert.deepEqual(getStampKeyAction({ key: 'ArrowRight' }, lollipop as any), { type: 'next-set' });
});

test('modifier shortcuts are ignored', () => {
  assert.equal(getStampKeyAction({ key: 'c', ctrlKey: true }, lollipop as any), null);
  assert.equal(getStampKeyAction({ key: 'a', metaKey: true }, lollipop as any), null);
  assert.equal(getStampKeyAction({ key: 'b', altKey: true }, lollipop as any), null);
});

test('unknown keys return no action', () => {
  assert.equal(getStampKeyAction({ key: 'z' }, lollipop as any), null);
  assert.equal(getStampKeyAction({ key: 'Enter' }, lollipop as any), null);
  assert.equal(getStampKeyAction({ key: 'a' }, undefined), null);
});
