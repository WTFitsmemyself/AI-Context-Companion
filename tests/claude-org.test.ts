import { describe, expect, it } from 'vitest';
import { derivePlan, normalizeOrgs, pickClaudeOrg } from '@/lib/claude-org';

/**
 * The usage endpoint is scoped to one Claude organization, so picking the
 * wrong org shows a percentage that does not match claude.ai. These cases
 * pin the documented preference order with synthetic payloads only.
 */

const org = (uuid: string, extra: Record<string, unknown> = {}) => ({
  uuid,
  name: `Org ${uuid}`,
  ...extra,
});

describe('normalizeOrgs', () => {
  it('accepts a bare array and an organizations wrapper', () => {
    expect(normalizeOrgs([org('a')]).map((o) => o.id)).toEqual(['a']);
    expect(
      normalizeOrgs({ organizations: [org('a'), org('b')] }).map((o) => o.id),
    ).toEqual(['a', 'b']);
  });

  it('returns an empty list for unusable payloads', () => {
    expect(normalizeOrgs(null)).toEqual([]);
    expect(normalizeOrgs('nope')).toEqual([]);
    expect(normalizeOrgs({ organizations: 'nope' })).toEqual([]);
    expect(normalizeOrgs([null, 42, {}, { name: 'no id' }])).toEqual([]);
  });

  it('falls back to id, trims whitespace, and drops duplicates', () => {
    const orgs = normalizeOrgs([
      { id: '  a  ', name: '  Alpha  ' },
      org('a'),
      org('b'),
    ]);
    expect(orgs.map((o) => o.id)).toEqual(['a', 'b']);
    expect(orgs[0].label).toBe('Alpha');
  });

  it('labels unnamed orgs from their id and reports chat capability honestly', () => {
    const [named, chatty, quiet, unknown] = normalizeOrgs([
      { uuid: 'abcdef123456' },
      org('c', { capabilities: ['chat'] }),
      org('d', { capabilities: ['api'] }),
      org('e'),
    ]);
    expect(named.label).toBe('Organization abcdef');
    expect(chatty.chat).toBe(true);
    expect(quiet.chat).toBe(false);
    expect(unknown.chat).toBeNull();
  });
});

describe('derivePlan', () => {
  it('reads clear plan signals from plan-like fields', () => {
    expect(derivePlan({ plan: 'claude_pro' })).toBe('Pro');
    expect(derivePlan({ tier: 'claude_max' })).toBe('Max');
    expect(derivePlan({ billing_type: 'team' })).toBe('Team');
    expect(derivePlan({ subscription: 'enterprise' })).toBe('Enterprise');
    expect(derivePlan({ capabilities: ['default_claude_ai'] })).toBe('Free');
  });

  it('never guesses a plan from the organization name', () => {
    expect(derivePlan({ name: 'Pro Free Team Max' })).toBeNull();
    expect(derivePlan({})).toBeNull();
    expect(derivePlan({ plan: 'something-else' })).toBeNull();
  });

  it('does not match plan words hiding inside other words', () => {
    expect(derivePlan({ plan: 'professional' })).toBeNull();
    expect(derivePlan({ plan: 'steam' })).toBeNull();
  });
});

describe('pickClaudeOrg', () => {
  const two = [org('a'), org('b')];

  it('reports none when there is nothing to pick', () => {
    expect(pickClaudeOrg([])).toEqual({
      id: null,
      reason: 'none',
      ambiguous: false,
      orgs: [],
    });
  });

  it('prefers an explicitly preferred id that exists, in order', () => {
    const pick = pickClaudeOrg(two, [null, 'missing', 'b', 'a']);
    expect(pick).toMatchObject({ id: 'b', reason: 'preferred', ambiguous: false });
  });

  it('ignores the placeholder default id as a preference', () => {
    const pick = pickClaudeOrg([org('default'), org('b')], ['default']);
    expect(pick).toMatchObject({ id: 'default', reason: 'first_fallback', ambiguous: true });
  });

  it('picks the only organization without ambiguity', () => {
    expect(pickClaudeOrg([org('a')])).toMatchObject({
      id: 'a',
      reason: 'only',
      ambiguous: false,
    });
  });

  it('picks the single chat-capable org over non-chat ones', () => {
    const pick = pickClaudeOrg([
      org('a', { capabilities: ['api'] }),
      org('b', { capabilities: ['chat'] }),
    ]);
    expect(pick).toMatchObject({ id: 'b', reason: 'chat_capable', ambiguous: false });
  });

  it('flags ambiguity when several orgs are chat-capable', () => {
    const pick = pickClaudeOrg([
      org('a', { capabilities: ['chat'] }),
      org('b', { capabilities: ['chat'] }),
    ]);
    expect(pick).toMatchObject({ id: 'a', reason: 'chat_capable', ambiguous: true });
  });

  it('falls back to the first org, flagged ambiguous, with no chat signal', () => {
    const pick = pickClaudeOrg(two);
    expect(pick).toMatchObject({ id: 'a', reason: 'first_fallback', ambiguous: true });
    expect(pick.orgs).toHaveLength(2);
  });
});
