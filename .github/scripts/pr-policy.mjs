const ADVISORY_MARKER = '<!-- pr-policy-advisory -->';
export const WOCS_LABEL = 'wocs';

/**
 * Returns true if the PR body selects or specifies Winter of Social Code (WoCS).
 * Ignores unchecked `- [ ]` template lines so default template text does not trigger.
 */
export function detectWocsProgram(prBody) {
  const body = prBody || '';
  // Strip HTML comments and unchecked markdown checkboxes before matching
  const withoutComments = body.replace(/<!--[\s\S]*?-->/g, '');
  const checkedRe = /^-\s*\[x\]\s*.*(?:winter\s+of\s+social\s+code|\bwocs\b)/im;
  if (checkedRe.test(withoutComments)) return true;

  // Also check explicit non-checkbox text inside `## Contribution Program` (e.g., `Other: Winter of Social Code`)
  const sectionMatch = withoutComments.match(/##\s*Contribution Program\s*\n([\s\S]*?)(?=\n##\s|$)/i);
  if (sectionMatch) {
    const activeLines = sectionMatch[1]
      .split(/\r?\n/)
      .map((line) => {
        if (/^\s*-\s*\[\s*\]\s*Other\s*:/i.test(line)) {
          return line.replace(/^\s*-\s*\[\s*\]\s*Other\s*:/i, '');
        }
        return /^\s*-\s*\[\s*\]/.test(line) ? '' : line;
      })
      .join('\n');
    if (/(?:winter\s+of\s+social\s+code|\bwocs\b)/i.test(activeLines)) {
      return true;
    }
  }

  return false;
}

export function isMaintainerOrDependabot(authorLogin, authorAssociation, owner) {
  if (authorLogin === 'dependabot[bot]' || authorLogin === 'dependabot') return true;
  if (authorLogin === owner) return true;
  return (
    authorAssociation === 'OWNER' ||
    authorAssociation === 'MEMBER' ||
    authorAssociation === 'COLLABORATOR'
  );
}

/**
 * Extracts same-repository issue numbers referenced with Closes / Fixes / Resolves keywords.
 */
export function extractLinkedIssueNumbers(prBody, owner, repo) {
  const body = prBody || '';
  const numbers = new Set();

  // Matches `#123` or `https://github.com/owner/repo/issues/123`
  const shortRe = /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+#(\d+)\b/gi;
  for (const m of body.matchAll(shortRe)) {
    numbers.add(Number(m[1]));
  }

  const escapedOwner = owner.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapedRepo = repo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const urlRe = new RegExp(
    `\\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\\s*:?\\s+https?:\\/\\/github\\.com\\/${escapedOwner}\\/${escapedRepo}\\/issues\\/(\\d+)\\b`,
    'gi',
  );
  for (const m of body.matchAll(urlRe)) {
    numbers.add(Number(m[1]));
  }

  return [...numbers];
}

async function upsertAdvisoryComment(github, owner, repo, prNumber, body) {
  const comments = await github.paginate(github.rest.issues.listComments, {
    owner,
    repo,
    issue_number: prNumber,
    per_page: 100,
  });
  const existing = comments.find((c) => (c.body || '').includes(ADVISORY_MARKER));
  const fullBody = `${body}\n\n${ADVISORY_MARKER}`;
  if (existing) {
    await github.rest.issues.updateComment({
      owner,
      repo,
      comment_id: existing.id,
      body: fullBody,
    });
  } else {
    await github.rest.issues.createComment({
      owner,
      repo,
      issue_number: prNumber,
      body: fullBody,
    });
  }
}

export async function validatePullRequestPolicy({
  github,
  owner,
  repo,
  prNumber,
  prBody,
  authorLogin,
  authorAssociation,
}) {
  if (authorLogin !== 'dependabot[bot]' && authorLogin !== 'dependabot' && detectWocsProgram(prBody)) {
    await github.rest.issues.addLabels({
      owner,
      repo,
      issue_number: prNumber,
      labels: [WOCS_LABEL],
    });
  }

  if (isMaintainerOrDependabot(authorLogin, authorAssociation, owner)) {
    return { status: 'exempt', reasons: [] };
  }

  const contributingUrl = `https://github.com/${owner}/${repo}/blob/main/CONTRIBUTING.md`;
  const linkedNumbers = extractLinkedIssueNumbers(prBody, owner, repo);

  if (linkedNumbers.length === 0) {
    const msg = [
      `### Advisory PR Policy Check`,
      `Hi @${authorLogin}, this PR does not currently link to a same-repository issue using \`Closes #<number>\`, \`Fixes #<number>\`, or \`Resolves #<number>\`.`,
      `- **How to fix**: Update your PR description to reference an approved issue where you are assigned (see [CONTRIBUTING.md](${contributingUrl})).`,
      `- **Re-running**: Editing the PR description or pushing a commit automatically re-runs this advisory check.`,
    ].join('\n');
    await upsertAdvisoryComment(github, owner, repo, prNumber, msg);
    return { status: 'advisory_fail', reasons: ['missing_linked_issue'] };
  }

  const failures = [];
  let validFound = false;

  for (const num of linkedNumbers) {
    try {
      const { data: issue } = await github.rest.issues.get({
        owner,
        repo,
        issue_number: num,
      });
      if (issue.pull_request) {
        failures.push(`#${num} is a pull request, not an issue.`);
        continue;
      }
      if (issue.state !== 'open') {
        failures.push(`#${num} is closed; PRs must link to an open approved issue.`);
        continue;
      }
      const labels = new Set((issue.labels || []).map((l) => (typeof l === 'string' ? l : l.name)));
      if (!labels.has('ready-for-contribution') || labels.has('needs-triage')) {
        failures.push(`#${num} is not approved yet (missing \`ready-for-contribution\`).`);
        continue;
      }
      const assignees = (issue.assignees || []).map((a) => a.login);
      if (!assignees.includes(authorLogin)) {
        failures.push(`@${authorLogin} is not currently assigned to #${num}.`);
        continue;
      }
      validFound = true;
      break;
    } catch {
      failures.push(`#${num} could not be found in ${owner}/${repo}.`);
    }
  }

  if (!validFound) {
    const msg = [
      `### Advisory PR Policy Check`,
      `Hi @${authorLogin}, thanks for opening this PR! Please check the following issue-first requirements:`,
      ...failures.map((f) => `- ${f}`),
      `- **How to re-run**: Once assigned/approved on the linked issue, edit the PR description, push a commit, or ask the maintainer to re-run the **PR Policy Check** workflow in Actions.`,
      `- See [CONTRIBUTING.md](${contributingUrl}) for details.`,
    ].join('\n');
    await upsertAdvisoryComment(github, owner, repo, prNumber, msg);
    return { status: 'advisory_fail', reasons: failures };
  }

  // If an earlier advisory comment exists, update it to show resolved status
  const comments = await github.paginate(github.rest.issues.listComments, {
    owner,
    repo,
    issue_number: prNumber,
    per_page: 100,
  });
  const existing = comments.find((c) => (c.body || '').includes(ADVISORY_MARKER));
  if (existing) {
    await github.rest.issues.updateComment({
      owner,
      repo,
      comment_id: existing.id,
      body: `### Advisory PR Policy Check\nAll issue-first checks passed for @${authorLogin}.\n\n${ADVISORY_MARKER}`,
    });
  }

  return { status: 'pass', reasons: [] };
}
