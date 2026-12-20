import { describe, it, expect, beforeEach } from 'vitest';
import { scrapeMessages, detectLimitWarning, userMessageCount } from '@/lib/scrapers';

describe('Provider DOM Scrapers & Radar', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  describe('ChatGPT Scraper', () => {
    it('scrapes conversation turns via data-message-author-role attributes', () => {
      document.body.innerHTML = `
        <main>
          <div data-message-author-role="user">
            <div>How do I reverse a string in Python?</div>
          </div>
          <div data-message-author-role="assistant">
            <div>You can use slicing: <code>s[::-1]</code></div>
          </div>
        </main>
      `;

      const { messages, structured } = scrapeMessages('chatgpt');
      expect(structured).toBe(true);
      expect(messages.length).toBe(2);
      expect(messages[0]).toEqual({ role: 'user', text: 'How do I reverse a string in Python?' });
      expect(messages[1].text).toContain('s[::-1]');
    });

    it('detects ChatGPT rate limit error turn', () => {
      document.body.innerHTML = `
        <div data-testid="conversation-turn-error">
          You've reached your limit for GPT-4o. Responses will use another model until your limit resets at 3:30 PM.
        </div>
      `;

      const warning = detectLimitWarning('chatgpt');
      expect(warning).not.toBeNull();
      expect(warning?.detected).toBe(true);
      expect(warning?.percentage).toBe(100);
      expect(warning?.resetsIn).toBe('Resets at 3:30 PM');
    });
  });

  describe('Claude Scraper', () => {
    it('scrapes Claude messages via data-testid selectors', () => {
      document.body.innerHTML = `
        <div>
          <div data-testid="user-message">Explain ACID transactions</div>
          <div data-testid="assistant-message">ACID stands for Atomicity, Consistency, Isolation, Durability.</div>
        </div>
      `;

      const { messages, structured } = scrapeMessages('claude');
      expect(structured).toBe(true);
      expect(messages.length).toBe(2);
      expect(messages[0].role).toBe('user');
      expect(messages[1].role).toBe('assistant');
    });

    it('detects Claude message countdown warning in banner', () => {
      document.body.innerHTML = `
        <div role="alert">You have 5 messages remaining until 6:00 PM</div>
      `;

      const warning = detectLimitWarning('claude');
      expect(warning).not.toBeNull();
      expect(warning?.detected).toBe(true);
      expect(warning?.message).toContain('5 messages remaining');
      expect(warning?.resetsIn).toBe('Resets at 6:00 PM');
      expect(warning?.percentage).toBeNull();
    });

    it('never triggers limit warning from assistant response text', () => {
      document.body.innerHTML = `
        <div data-testid="assistant-message">
          <div class="banner">You have 5 messages remaining until 6:00 PM</div>
        </div>
      `;

      const warning = detectLimitWarning('claude');
      expect(warning).toBeNull();
    });
  });

  describe('Gemini Scraper', () => {
    it('scrapes Gemini custom elements', () => {
      document.body.innerHTML = `
        <user-query>What is Quantum Computing?</user-query>
        <model-response>Quantum computing uses qubits instead of classical bits.</model-response>
      `;

      const { messages, structured } = scrapeMessages('gemini');
      expect(structured).toBe(true);
      expect(messages.length).toBe(2);
      expect(messages[0].role).toBe('user');
      expect(messages[1].role).toBe('assistant');
    });
  });

  describe('DeepSeek Scraper', () => {
    it('scrapes DeepSeek markdown containers', () => {
      document.body.innerHTML = `
        <div class="ds-user-message">Write a quicksort in C</div>
        <div class="ds-markdown">void quicksort(int arr[], int low, int high) { ... }</div>
      `;

      const { messages, structured } = scrapeMessages('deepseek');
      expect(structured).toBe(true);
      expect(messages.length).toBe(2);
      expect(messages[0].role).toBe('user');
      expect(messages[1].role).toBe('assistant');
    });
  });

  describe('Perplexity Scraper', () => {
    it('scrapes Perplexity query and markdown-content turns and counts user turns', () => {
      document.body.innerHTML = `
        <main>
          <div class="group/query">What is WebAssembly?</div>
          <div id="markdown-content-1">WebAssembly is a binary instruction format for web browsers.</div>
        </main>
      `;

      const { messages, structured } = scrapeMessages('perplexity');
      expect(structured).toBe(true);
      expect(messages).toEqual([
        { role: 'user', text: 'What is WebAssembly?' },
        {
          role: 'assistant',
          text: 'WebAssembly is a binary instruction format for web browsers.',
        },
      ]);
      expect(userMessageCount('perplexity')).toBe(1);
    });
  });

  describe('Grok Scraper', () => {
    it('scrapes Grok message-bubble turns and counts user turns', () => {
      document.body.innerHTML = `
        <main>
          <div class="items-end">
            <div class="message-bubble">Summarize CRDTs in one line.</div>
          </div>
          <div class="items-start">
            <div class="message-bubble">CRDTs are data structures that merge concurrently without conflicts.</div>
          </div>
        </main>
      `;

      const { messages, structured } = scrapeMessages('grok');
      expect(structured).toBe(true);
      expect(messages).toEqual([
        { role: 'user', text: 'Summarize CRDTs in one line.' },
        {
          role: 'assistant',
          text: 'CRDTs are data structures that merge concurrently without conflicts.',
        },
      ]);
      expect(userMessageCount('grok')).toBe(1);
    });
  });

  describe('Copilot Scraper', () => {
    it('scrapes Copilot user-message and ai-message turns and counts user turns', () => {
      document.body.innerHTML = `
        <main>
          <div data-content="user-message">How does HTTP/3 differ from HTTP/2?</div>
          <div data-content="ai-message">HTTP/3 runs over QUIC instead of TCP.</div>
        </main>
      `;

      const { messages, structured } = scrapeMessages('copilot');
      expect(structured).toBe(true);
      expect(messages).toEqual([
        { role: 'user', text: 'How does HTTP/3 differ from HTTP/2?' },
        { role: 'assistant', text: 'HTTP/3 runs over QUIC instead of TCP.' },
      ]);
      expect(userMessageCount('copilot')).toBe(1);
    });
  });
});
