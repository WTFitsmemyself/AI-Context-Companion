import { describe, it, expect } from 'vitest';
import { PROVIDERS, PROVIDER_IDS, detectProvider } from '@/lib/providers';
import type { ProviderId } from '@/lib/types';

// Hostnames are spelled out on purpose: if an alias is dropped from
// lib/providers.ts these cases should fail, not quietly follow along.
const HOST_CASES: Array<[string, ProviderId]> = [
  ['chatgpt.com', 'chatgpt'],
  ['chat.openai.com', 'chatgpt'],
  ['claude.ai', 'claude'],
  ['gemini.google.com', 'gemini'],
  ['perplexity.ai', 'perplexity'],
  ['www.perplexity.ai', 'perplexity'],
  ['grok.com', 'grok'],
  ['chat.deepseek.com', 'deepseek'],
  ['copilot.microsoft.com', 'copilot'],
];

describe('detectProvider', () => {
  it.each(HOST_CASES)('maps %s to %s', (hostname, expected) => {
    expect(detectProvider(hostname)).toBe(expected);
  });

  it('covers all seven providers', () => {
    expect([...PROVIDER_IDS].sort()).toEqual(
      ['chatgpt', 'claude', 'copilot', 'deepseek', 'gemini', 'grok', 'perplexity'].sort(),
    );
    expect(new Set(HOST_CASES.map(([, id]) => id))).toEqual(new Set(PROVIDER_IDS));
  });

  it.each(PROVIDER_IDS)('resolves the new-chat URL hostname for %s to itself', (id) => {
    const hostname = new URL(PROVIDERS[id].newUrl).hostname;
    expect(detectProvider(hostname)).toBe(id);
  });

  it.each(['example.org', 'notchatgpt.com', 'chatgpt.com.evil.example', ''])(
    'returns null for unsupported hostname %j',
    (hostname) => {
      expect(detectProvider(hostname)).toBeNull();
    },
  );
});
