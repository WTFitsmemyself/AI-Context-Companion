import { afterEach, describe, expect, it, vi } from 'vitest';
import { getChromeStoreUrl } from '../landing/lib/chrome-store-url';

describe('Chrome Web Store links', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('uses the published extension when no URL is configured', () => {
    vi.stubEnv('NEXT_PUBLIC_CHROME_STORE_URL', undefined);
    expect(getChromeStoreUrl('website')).toBe(
      'https://chromewebstore.google.com/detail/ai-context-companion/dchpdeefnchcehnjjeggbamkmehhmahp?utm_source=website',
    );
  });

  it.each([
    ['website', '/store', '/store?utm_source=website'],
    ['website', '/store?lang=en#details', '/store?lang=en&utm_source=website#details'],
    ['website', '/store?utm_source=partner#details', '/store?utm_source=partner#details'],
    ['uninstall', '/store#details', '/store?utm_source=uninstall#details'],
    ['uninstall', '/store?lang=en&utm_source=partner#details', '/store?lang=en&utm_source=uninstall#details'],
  ] as const)('builds the %s link for %s', (source, path, expected) => {
    vi.stubEnv('NEXT_PUBLIC_CHROME_STORE_URL', `https://example.test${path}`);
    expect(getChromeStoreUrl(source)).toBe(`https://example.test${expected}`);
  });
});
