import { describe, expect, it } from 'vitest';
import { renderCapsule, type HandoffSections } from '@/lib/handoff';
import { DEFAULT_CAPSULE_OPTIONS } from '@/lib/types';

const FULL_SECTIONS: HandoffSections = {
  title: 'Capsule Section Test',
  providerName: 'Claude',
  problem: 'UNIQUE_PROBLEM_TEXT: Fix token refresh race condition.',
  tried: ['UNIQUE_TRIED_TEXT: Added mutex around refresh call.'],
  decisions: ['UNIQUE_DECISION_TEXT: Keep refresh logic in background worker.'],
  code: ['```ts\n// UNIQUE_CODE_TEXT\nexport const refreshOnce = () => true;\n```'],
  next: ['UNIQUE_NEXT_TEXT: Add regression test for concurrent tabs.'],
  latest: 'UNIQUE_LATEST_TEXT: Verify all existing auth tests still pass.',
  transcript: 'UNIQUE_TRANSCRIPT_TEXT: Full raw conversation transcript.',
};

describe('renderCapsule optional sections (#69)', () => {
  it('includes all six summary sections by default and omits full transcript', () => {
    const { text } = renderCapsule(FULL_SECTIONS);

    expect(text).toContain('# Context handoff: Capsule Section Test');
    expect(text).toContain('## Problem / Goal');
    expect(text).toContain('UNIQUE_PROBLEM_TEXT');
    expect(text).toContain('## What has been tried & outcomes');
    expect(text).toContain('UNIQUE_TRIED_TEXT');
    expect(text).toContain('## Decisions made & constraints');
    expect(text).toContain('UNIQUE_DECISION_TEXT');
    expect(text).toContain('## Relevant code');
    expect(text).toContain('UNIQUE_CODE_TEXT');
    expect(text).toContain('## Next steps');
    expect(text).toContain('UNIQUE_NEXT_TEXT');
    expect(text).toContain('## Latest request');
    expect(text).toContain('UNIQUE_LATEST_TEXT');

    expect(text).not.toContain('## Full conversation transcript');
    expect(text).not.toContain('UNIQUE_TRANSCRIPT_TEXT');
  });

  it('omits code or decisions heading and text when individually disabled', () => {
    const withoutCode = renderCapsule(FULL_SECTIONS, {
      ...DEFAULT_CAPSULE_OPTIONS,
      includeCode: false,
    });
    expect(withoutCode.text).not.toContain('## Relevant code');
    expect(withoutCode.text).not.toContain('UNIQUE_CODE_TEXT');
    expect(withoutCode.text).toContain('## Decisions made & constraints');
    expect(withoutCode.text).toContain('UNIQUE_DECISION_TEXT');

    const withoutDecisions = renderCapsule(FULL_SECTIONS, {
      ...DEFAULT_CAPSULE_OPTIONS,
      includeDecisions: false,
    });
    expect(withoutDecisions.text).not.toContain('## Decisions made & constraints');
    expect(withoutDecisions.text).not.toContain('UNIQUE_DECISION_TEXT');
    expect(withoutDecisions.text).toContain('## Relevant code');
    expect(withoutDecisions.text).toContain('UNIQUE_CODE_TEXT');
  });

  it('includes nonempty transcript when enabled and omits heading when transcript is empty', () => {
    const withTranscript = renderCapsule(FULL_SECTIONS, {
      ...DEFAULT_CAPSULE_OPTIONS,
      includeTranscript: true,
    });
    expect(withTranscript.text).toContain('## Full conversation transcript');
    expect(withTranscript.text).toContain('UNIQUE_TRANSCRIPT_TEXT');

    const emptyTranscript = renderCapsule(
      { ...FULL_SECTIONS, transcript: '' },
      { ...DEFAULT_CAPSULE_OPTIONS, includeTranscript: true },
    );
    expect(emptyTranscript.text).not.toContain('## Full conversation transcript');
  });

  it('uses fallback wording for empty enabled sections', () => {
    const emptySections: HandoffSections = {
      title: 'Empty Sections',
      providerName: 'ChatGPT',
      problem: 'Not detected.',
      tried: [],
      decisions: [],
      code: [],
      next: [],
      latest: '_None._',
      transcript: '',
    };

    const { text } = renderCapsule(emptySections);
    expect(text).toContain('Nothing captured.');
    expect(text).toContain('No explicit decisions detected.');
    expect(text).toContain('_No code captured._');
    expect(text).toContain('Continue from the latest request below.');
  });
});
