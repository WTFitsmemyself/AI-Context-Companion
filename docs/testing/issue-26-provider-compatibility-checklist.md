# Issue #26 – AI Provider Compatibility Testing Checklist

## 1. Test Environment

- Operating System: Windows 11
- Browser: Google Chrome 158.0.8127.108 (Official Build) (64-bit)
- Extension Version: v1.3.0
- Test Date: 2026-12-15
- Test Data: Synthetic conversation and sample Python project
- Repository: AI-Context-Companion

## 2. AI Providers

The following providers are included in the manual compatibility tests:

- [ ] ChatGPT
- [ ] Claude
- [ ] Gemini
- [ ] DeepSeek
- [ ] Perplexity
- [ ] Grok
- [ ] Copilot

## 3. Provider Detection Testing

For each provider:

- [ ] Open the provider website.
- [ ] Open the Context Companion extension.
- [ ] Select the Improve interface.
- [ ] Verify that the displayed provider label matches the current provider.
- [ ] Record PASS, FAIL, or UNTESTED.
- [ ] Document any unexpected behavior and reproduction steps.

## 4. Chat Handoff Testing

For each provider:

- [ ] Open a synthetic conversation.
- [ ] Capture the conversation using Chat Handoff.
- [ ] Verify that the capsule is generated.
- [ ] Verify that the current capsule can be copied to the clipboard.
- [ ] Export the capsule as a Markdown (`.md`) file.
- [ ] Verify that the downloaded Markdown file opens and shows the capsule content.
- [ ] Verify that transcript inclusion works.
- [ ] Select the provider as the destination.
- [ ] Verify that the destination chat opens.
- [ ] Verify that the capsule is inserted into the message composer.
- [ ] Confirm that the message is not sent automatically.

## 5. Code Handoff Testing

Use a synthetic ZIP project containing `code-handoff-test/main.py`.

- [ ] Upload the ZIP file.
- [ ] Verify that the archive is parsed.
- [ ] Verify that the Python source file is extracted.
- [ ] Verify that the generated capsule contains the file tree.
- [ ] Verify that the capsule includes the Python source code.
- [ ] Verify that Copy Capsule works.
- [ ] Verify that Open in ChatGPT inserts the capsule.
- [ ] Test transfer to Claude.
- [ ] Test transfer to Gemini.
- [ ] Test transfer to DeepSeek.
- [ ] Test transfer to Perplexity.
- [ ] Test transfer to Grok.
- [ ] Test transfer to Copilot.

## 6. Checkpoint Testing

- [ ] Click Checkpoint.
- [ ] Verify that checkpoint content is inserted into the active chat composer.
- [ ] Verify that the message is not sent automatically.
- [ ] Test supported destination providers.
- [ ] Record any provider-specific insertion failures.

## 7. Clear Testing

- [ ] Generate a Code Handoff capsule.
- [ ] Click Clear.
- [ ] Verify that generated capsule details disappear.
- [ ] Verify that extracted file details disappear.
- [ ] Verify that target provider controls disappear.
- [ ] Record whether uploaded ZIP information remains visible.

## 8. Usage Tracking

- [ ] Verify local turn tracking.
- [ ] Verify that the turn count updates after a synthetic prompt.
- [ ] Record the displayed usage estimate.
- [ ] Check provider-specific usage support.

## 9. Result Classification

Use the following statuses:

- **PASS:** Feature works as expected.
- **FAIL:** Feature does not work as expected and the failure is reproducible.
- **UNSUPPORTED:** Feature is not supported by the provider or documented implementation.
- **UNTESTED:** Feature has not been tested or could not be verified.

## 10. Privacy and Safety

- Use synthetic conversations and sample code only.
- Never include real credentials, API keys, or private conversations.
- Do not send transferred handoff content automatically.
- Do not expose sensitive information in screenshots or reports.

## 11. Final Review

- [ ] Record browser and extension versions.
- [ ] Document reproduction steps for failures.
- [ ] Include observed behavior rather than assumptions.
- [ ] Compare results with the documented provider compatibility matrix.
- [ ] Review the final compatibility report before submitting the PR.