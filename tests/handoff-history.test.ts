import { describe, it, expect } from 'vitest';
import { SAVED_HANDOFFS_INITIAL, visibleHandoffs } from '@/lib/handoff';
import type { Handoff } from '@/lib/types';

const demo = (n: number): Handoff => ({
  id: `demo-${n}`,
  title: `Demo ${n}`,
  provider: null,
  content: `Content for Demo ${n}`,
  createdAt: n,
});

// Newest first, the order Handoff.tsx saves in: Demo 7 … Demo 1.
const saved = (count: number) => Array.from({ length: count }, (_, i) => demo(count - i));

describe('Saved handoff list selection', () => {
  it('shows nothing for an empty history', () => {
    expect(visibleHandoffs([], false)).toEqual([]);
    expect(visibleHandoffs([], true)).toEqual([]);
  });

  it('shows all six entries when six are saved', () => {
    const history = saved(6);
    expect(SAVED_HANDOFFS_INITIAL).toBe(6);
    expect(visibleHandoffs(history, false).map((h) => h.title)).toEqual([
      'Demo 6',
      'Demo 5',
      'Demo 4',
      'Demo 3',
      'Demo 2',
      'Demo 1',
    ]);
    expect(visibleHandoffs(history, true)).toHaveLength(6);
  });

  it('keeps the initial list at six but makes the seventh, older handoff reachable', () => {
    const history = saved(7);
    const initial = visibleHandoffs(history, false);
    expect(initial).toHaveLength(6);
    expect(initial.map((h) => h.title)).not.toContain('Demo 1');

    const expanded = visibleHandoffs(history, true);
    expect(expanded).toHaveLength(7);
    expect(expanded.at(-1)?.title).toBe('Demo 1');
    expect(expanded.at(-1)?.content).toBe('Content for Demo 1');
  });

  it('makes every retained handoff reachable at the 50-entry retention limit', () => {
    const history = saved(50);
    expect(visibleHandoffs(history, false)).toHaveLength(6);
    const expanded = visibleHandoffs(history, true);
    expect(expanded).toHaveLength(50);
    expect(expanded.at(-1)?.title).toBe('Demo 1');
  });

  it('keeps remaining entries reachable after an older entry is deleted', () => {
    const history = saved(7).filter((h) => h.id !== 'demo-1');
    expect(visibleHandoffs(history, false)).toHaveLength(6);
    expect(visibleHandoffs(history, true).map((h) => h.title)).toEqual([
      'Demo 7',
      'Demo 6',
      'Demo 5',
      'Demo 4',
      'Demo 3',
      'Demo 2',
    ]);
  });

  it('does not mutate the stored history', () => {
    const history = saved(7);
    visibleHandoffs(history, false);
    expect(history).toHaveLength(7);
  });
});
