import { afterEach, describe, expect, it } from 'vitest';
import { getVisibleSupportButtons, SUPPORT_CONFIG } from '../landing/lib/support';

const originalConfig = { ...SUPPORT_CONFIG };

function setSupportConfig(overrides: Partial<Record<keyof typeof SUPPORT_CONFIG, string>>) {
  Object.assign(SUPPORT_CONFIG, overrides);
}

describe('landing/lib/support getVisibleSupportButtons (#66)', () => {
  afterEach(() => {
    Object.assign(SUPPORT_CONFIG, originalConfig);
  });

  it('returns an empty array when all URLs are empty or whitespace-only', () => {
    setSupportConfig({
      BUY_ME_A_COFFEE_URL: '',
      KOFI_URL: '   \t ',
      GITHUB_SPONSORS_URL: '\n  ',
    });

    expect(getVisibleSupportButtons()).toEqual([]);
  });

  it('returns only populated URLs, trimmed and in original relative order', () => {
    setSupportConfig({
      BUY_ME_A_COFFEE_URL: '  https://example.org/coffee  ',
      KOFI_URL: '   ',
      GITHUB_SPONSORS_URL: '  https://example.org/sponsors ',
    });

    const buttons = getVisibleSupportButtons();
    expect(buttons.map((b) => ({ id: b.id, url: b.url }))).toEqual([
      { id: 'bmac', url: 'https://example.org/coffee' },
      { id: 'sponsors', url: 'https://example.org/sponsors' },
    ]);
  });

  it('orders all three configured buttons as bmac, kofi, sponsors', () => {
    setSupportConfig({
      BUY_ME_A_COFFEE_URL: 'https://example.org/coffee',
      KOFI_URL: 'https://example.org/kofi',
      GITHUB_SPONSORS_URL: 'https://example.org/sponsors',
    });

    const buttons = getVisibleSupportButtons();
    expect(buttons.map((b) => b.id)).toEqual(['bmac', 'kofi', 'sponsors']);
  });
});
