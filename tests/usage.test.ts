
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usageFor } from '@/lib/usage';
import type { UsageEvent } from '@/lib/types';

const NOW = Date.parse('2026-01-02T12:00:00.000Z');
const HOUR = 3_600_000;

const limit = { messages: 4, windowHours: 3 };

const events: UsageEvent[] = [
  {
    t: Date.parse('2026-01-02T11:00:00.000Z'),
    provider: 'chatgpt',
    model: null,
    session: 'chatgpt-newer',
  },
  {
    t: Date.parse('2026-01-02T08:59:59.999Z'),
    provider: 'chatgpt',
    model: null,
    session: 'chatgpt-expired',
  },
  {
    t: Date.parse('2026-01-02T10:00:00.000Z'),
    provider: 'gemini',
    model: null,
    session: 'gemini-event',
  },
  {
    t: Date.parse('2026-01-02T09:00:00.000Z'),
    provider: 'chatgpt',
    model: null,
    session: 'chatgpt-cutoff',
  },
];

afterEach(() => {
  vi.useRealTimers();
});

describe('usageFor rolling-window boundaries', () => {
  it('includes the exact cutoff and excludes expired events', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(NOW));

    expect(usageFor(events, 'chatgpt', limit)).toEqual({
      used: 2,
      limit: 4,
      ratio: 0.5,
      resetsAt: NOW,
    });
  });

  it('excludes an event one millisecond past the cutoff', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(NOW + 1));

    expect(usageFor(events, 'chatgpt', limit)).toEqual({
      used: 1,
      limit: 4,
      ratio: 0.25,
      resetsAt: Date.parse('2026-01-02T14:00:00.000Z'),
    });
  });

  it('isolates usage by provider', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(NOW));

    expect(usageFor(events, 'gemini', limit)).toEqual({
      used: 1,
      limit: 4,
      ratio: 0.25,
      resetsAt: Date.parse('2026-01-02T13:00:00.000Z'),
    });
  });

  it('uses the oldest matching event for the next reset', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(NOW));

    // Input is intentionally unsorted.
    expect(usageFor(events, 'chatgpt', limit).resetsAt).toBe(
      NOW + 0 * HOUR,
    );
  });

  it('returns zero usage and null reset when the window is empty', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(Date.parse('2026-01-02T14:00:00.001Z')));

    expect(usageFor(events, 'chatgpt', limit)).toEqual({
      used: 0,
      limit: 4,
      ratio: 0,
      resetsAt: null,
    });
  });
});
