import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_USAGE_ENGINE,
  USAGE_ENGINE_SCHEMA_VERSION,
  getUsageEngineState,
  usageEngineItem,
} from '@/lib/storage';
import type { AccountUsageState, UsageEngineStorage } from '@/lib/usage-types';

/**
 * getUsageEngineState() is the upgrade gate for stored usage data: anything
 * missing or older than the current schema is discarded and rebuilt from the
 * next provider reading, while current state must survive untouched. These
 * cases stub the storage item with synthetic values only — no browser data.
 */

const account = (accountKey: string): AccountUsageState => ({
  accountKey,
  buckets: {},
  readingsHistory: [],
  reconciledTurns: [],
  lastSyncAt: 1_700_000_000_000,
});

/** Point the storage reader at one synthetic stored value for a single case. */
function stubStoredValue(value: unknown): void {
  vi.spyOn(usageEngineItem, 'getValue').mockResolvedValue(
    value as UsageEngineStorage,
  );
}

const freshDefaults: UsageEngineStorage = {
  schemaVersion: USAGE_ENGINE_SCHEMA_VERSION,
  accounts: {},
  activeAccountKey: 'default',
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getUsageEngineState storage recovery', () => {
  it('returns fresh defaults when nothing is stored yet', async () => {
    stubStoredValue(null);
    await expect(getUsageEngineState()).resolves.toEqual(freshDefaults);

    stubStoredValue(undefined);
    await expect(getUsageEngineState()).resolves.toEqual(freshDefaults);
  });

  it('discards stored state that has no schema version', async () => {
    stubStoredValue({
      accounts: { 'org-9': account('org-9') },
      activeAccountKey: 'org-9',
    });

    await expect(getUsageEngineState()).resolves.toEqual(freshDefaults);
  });

  it('discards stored state whose schema version is not a number', async () => {
    stubStoredValue({
      schemaVersion: String(USAGE_ENGINE_SCHEMA_VERSION),
      accounts: { 'org-9': account('org-9') },
      activeAccountKey: 'org-9',
    });

    await expect(getUsageEngineState()).resolves.toEqual(freshDefaults);
  });

  it('discards version 2 state instead of keeping its accounts', async () => {
    stubStoredValue({
      schemaVersion: USAGE_ENGINE_SCHEMA_VERSION - 1,
      accounts: { 'org-9': account('org-9') },
      activeAccountKey: 'org-9',
    });

    const state = await getUsageEngineState();
    expect(state).toEqual(freshDefaults);
    expect(state.accounts).not.toHaveProperty('org-9');
  });

  it('preserves current-version state, including a non-default account', async () => {
    const stored: UsageEngineStorage = {
      schemaVersion: USAGE_ENGINE_SCHEMA_VERSION,
      accounts: { 'org-9': account('org-9') },
      activeAccountKey: 'org-9',
      backoffUntil: 1_700_000_060_000,
      backoffAttempts: 2,
    };
    stubStoredValue(stored);

    const state = await getUsageEngineState();
    expect(state).toEqual(stored);
    expect(state.activeAccountKey).toBe('org-9');
    expect(state.accounts['org-9'].lastSyncAt).toBe(1_700_000_000_000);
  });

  it('hands out independent defaults so callers cannot poison later reads', async () => {
    stubStoredValue(null);

    const first = await getUsageEngineState();
    first.accounts['org-9'] = account('org-9');
    first.activeAccountKey = 'org-9';

    await expect(getUsageEngineState()).resolves.toEqual(freshDefaults);
    expect(DEFAULT_USAGE_ENGINE.accounts).toEqual({});
    expect(DEFAULT_USAGE_ENGINE.activeAccountKey).toBe('default');
  });
});
