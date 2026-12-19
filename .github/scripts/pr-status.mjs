export const PR_STATUS_MARKER = '<!-- pr-status-summary -->';
export const READY_TO_MERGE_LABEL = 'ready-to-merge';
export const NEEDS_FIXES_LABEL = 'needs-fixes';
export const RESOLVE_CONFLICTS_LABEL = 'resolve conflicts';

function sleep(ms) {
  return ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve();
}

export function isPrConflicted(pr) {
  return pr?.mergeable === false || pr?.mergeable_state === 'dirty';
}

/**
 * Resolves a PR's mergeable state, retrying briefly if GitHub is still computing it (`null`).
 */
export async function resolvePrMergeable({
  github,
  owner,
  repo,
  pullNumber,
  initialPr = null,
  maxAttempts = 3,
  delayMs = 2000,
}) {
  let pr = initialPr;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (pr && (typeof pr.mergeable === 'boolean' || pr.mergeable_state === 'dirty')) {
      return pr;
    }
    if (attempt > 0) {
      await sleep(delayMs);
    }
    const { data } = await github.rest.pulls.get({ owner, repo, pull_number: pullNumber });
    pr = data;
  }
  return pr;
}

/**
 * Adds `resolve conflicts` (and removes `ready-to-merge`) when conflicted;
 * removes `resolve conflicts` when conflicts are resolved.
 */
export async function syncConflictLabelForPr({ github, owner, repo, pr, delayMs = 2000 }) {
  const resolvedPr = await resolvePrMergeable({
    github,
    owner,
    repo,
    pullNumber: pr.number,
    initialPr: pr,
    delayMs,
  });
  const conflicted = isPrConflicted(resolvedPr);
  const existingLabels = new Set((resolvedPr?.labels || []).map((l) => l.name));

  if (conflicted) {
    if (!existingLabels.has(RESOLVE_CONFLICTS_LABEL)) {
      await github.rest.issues.addLabels({
        owner,
        repo,
        issue_number: pr.number,
        labels: [RESOLVE_CONFLICTS_LABEL],
      });
    }
    if (existingLabels.has(READY_TO_MERGE_LABEL)) {
      await github.rest.issues.removeLabel({
        owner,
        repo,
        issue_number: pr.number,
        name: READY_TO_MERGE_LABEL,
      }).catch(() => {});
    }
    return { prNumber: pr.number, conflicted: true };
  }

  if (resolvedPr?.mergeable === true && existingLabels.has(RESOLVE_CONFLICTS_LABEL)) {
    await github.rest.issues.removeLabel({
      owner,
      repo,
      issue_number: pr.number,
      name: RESOLVE_CONFLICTS_LABEL,
    }).catch(() => {});
  }

  return { prNumber: pr.number, conflicted: false, mergeable: resolvedPr?.mergeable ?? null };
}

/**
 * Checks all open PRs for merge conflicts (e.g., after a push to `main`).
 */
export async function syncAllOpenPrConflicts({ github, owner, repo, delayMs = 2000 }) {
  const openPrs = await github.paginate(github.rest.pulls.list, {
    owner,
    repo,
    state: 'open',
    per_page: 100,
  });
  const results = [];
  for (const pr of openPrs) {
    results.push(await syncConflictLabelForPr({ github, owner, repo, pr, delayMs }));
  }
  return results;
}

/**
 * Classifies a workflow run conclusion for both the summary badge and the
 * status labels, so the two can never disagree about what counts as a
 * success or a failure. Anything unrecognised (cancelled, neutral,
 * skipped, missing, ...) is 'other' and keeps the existing fallback
 * behaviour in both places.
 */
function classifyConclusion(conclusion) {
  if (conclusion === 'success') return 'success';
  if (
    conclusion === 'failure' ||
    conclusion === 'timed_out' ||
    conclusion === 'action_required'
  ) {
    return 'failure';
  }
  return 'other';
}

/**
 * Groups changed PR files by project area and computes line stats.
 */
export function summarizeChangedFiles(files) {
  const areas = {
    'Extension': [],
    'Landing Website': [],
    'Promo Video': [],
    'GitHub / CI': [],
    'Docs & Config': [],
  };

  let additions = 0;
  let deletions = 0;

  for (const f of files) {
    const name = f.filename || '';
    additions += f.additions || 0;
    deletions += f.deletions || 0;

    if (name.startsWith('landing/')) {
      areas['Landing Website'].push(f);
    } else if (name.startsWith('promo-video/')) {
      areas['Promo Video'].push(f);
    } else if (name.startsWith('.github/')) {
      areas['GitHub / CI'].push(f);
    } else if (
      name.startsWith('entrypoints/') ||
      name.startsWith('lib/') ||
      name.startsWith('components/') ||
      name.startsWith('hooks/') ||
      name.startsWith('utils/') ||
      name.startsWith('tests/') ||
      name.startsWith('public/') ||
      name === 'wxt.config.ts'
    ) {
      areas['Extension'].push(f);
    } else {
      areas['Docs & Config'].push(f);
    }
  }

  return { areas, totalFiles: files.length, additions, deletions };
}

/**
 * Builds the markdown PR summary comment body.
 */
export function formatPrSummaryComment({ conclusion, jobs, filesSummary, runUrl }) {
  const status = classifyConclusion(conclusion);

  const badge = status === 'success'
    ? 'Ready to merge (`ready-to-merge`)'
    : status === 'failure'
      ? 'Needs fixes (`needs-fixes`)'
      : `CI ${conclusion || 'completed'}`;

  const lines = [
    PR_STATUS_MARKER,
    `### PR Summary & CI Status: ${badge}`,
    '',
    `- **Files changed:** ${filesSummary.totalFiles} (\`+${filesSummary.additions}\` / \`-${filesSummary.deletions}\`)`,
  ];

  const touchedAreas = Object.entries(filesSummary.areas)
    .filter(([, list]) => list.length > 0)
    .map(([area, list]) => `${area} (${list.length})`);
  if (touchedAreas.length > 0) {
    lines.push(`- **Areas touched:** ${touchedAreas.join(', ')}`);
  }

  if (jobs.length > 0) {
    lines.push('', '#### CI/CD Checks', '| Job | Result |', '|---|---|');
    for (const job of jobs) {
      const icon =
        job.conclusion === 'success'
          ? 'Passed'
          : job.conclusion === 'skipped'
            ? 'Skipped'
            : job.conclusion === 'cancelled'
              ? 'Cancelled'
              : 'Failed';
      lines.push(`| ${job.name} | ${icon} |`);
    }
  }

  const allFiles = Object.values(filesSummary.areas).flat();
  if (allFiles.length > 0) {
    const preview = allFiles.slice(0, 20);
    lines.push('', '<details>', `<summary>What changed (${allFiles.length} file${allFiles.length === 1 ? '' : 's'})</summary>`, '');
    for (const f of preview) {
      lines.push(`- \`${f.filename}\` (${f.status || 'modified'}, +${f.additions || 0}/-${f.deletions || 0})`);
    }
    if (allFiles.length > preview.length) {
      lines.push(`- ...and ${allFiles.length - preview.length} more file(s)`);
    }
    lines.push('', '</details>');
  }

  if (runUrl) {
    lines.push('', `[View CI workflow run](${runUrl})`);
  }

  return lines.join('\n');
}

async function resolveOpenPrsForRun({ github, owner, repo, workflowRun }) {
  if (Array.isArray(workflowRun.pull_requests) && workflowRun.pull_requests.length > 0) {
    const prs = [];
    for (const ref of workflowRun.pull_requests) {
      const { data } = await github.rest.pulls.get({ owner, repo, pull_number: ref.number });
      if (data.state === 'open') prs.push(data);
    }
    if (prs.length > 0) return prs;
  }

  // Fallback for fork PRs where workflow_run.pull_requests can be empty
  const { data: openPrs } = await github.rest.pulls.list({
    owner,
    repo,
    state: 'open',
    per_page: 50,
  });
  return openPrs.filter((pr) => pr.head?.sha === workflowRun.head_sha);
}

/**
 * Updates `ready-to-merge` / `needs-fixes` labels and posts/updates the PR summary comment.
 */
export async function syncPrStatusAndSummary({ github, owner, repo, workflowRun }) {
  const prs = await resolveOpenPrsForRun({ github, owner, repo, workflowRun });
  if (prs.length === 0) {
    return { updatedPrs: [], skippedReason: 'no_matching_open_pr' };
  }

  const { data: jobsData } = await github.rest.actions.listJobsForWorkflowRun({
    owner,
    repo,
    run_id: workflowRun.id,
    per_page: 50,
  });
  const jobs = jobsData.jobs || [];

  const conclusion = workflowRun.conclusion;
  const status = classifyConclusion(conclusion);

  const updatedPrs = [];

  for (const pr of prs) {
    const conflictState = await syncConflictLabelForPr({ github, owner, repo, pr });
    const existingLabels = new Set((pr.labels || []).map((l) => l.name));

    if (status === 'success' && !conflictState.conflicted) {
      if (!existingLabels.has(READY_TO_MERGE_LABEL)) {
        await github.rest.issues.addLabels({
          owner,
          repo,
          issue_number: pr.number,
          labels: [READY_TO_MERGE_LABEL],
        });
      }
      if (existingLabels.has(NEEDS_FIXES_LABEL)) {
        await github.rest.issues.removeLabel({
          owner,
          repo,
          issue_number: pr.number,
          name: NEEDS_FIXES_LABEL,
        }).catch(() => {});
      }
    } else if (status === 'failure') {
      if (!existingLabels.has(NEEDS_FIXES_LABEL)) {
        await github.rest.issues.addLabels({
          owner,
          repo,
          issue_number: pr.number,
          labels: [NEEDS_FIXES_LABEL],
        });
      }
      if (existingLabels.has(READY_TO_MERGE_LABEL)) {
        await github.rest.issues.removeLabel({
          owner,
          repo,
          issue_number: pr.number,
          name: READY_TO_MERGE_LABEL,
        }).catch(() => {});
      }
    } else if (existingLabels.has(READY_TO_MERGE_LABEL)) {
      await github.rest.issues.removeLabel({
        owner,
        repo,
        issue_number: pr.number,
        name: READY_TO_MERGE_LABEL,
      }).catch(() => {});
    }

    const files = await github.paginate(github.rest.pulls.listFiles, {
      owner,
      repo,
      pull_number: pr.number,
      per_page: 100,
    });
    const filesSummary = summarizeChangedFiles(files);
    const body = formatPrSummaryComment({
      conclusion,
      jobs,
      filesSummary,
      runUrl: workflowRun.html_url,
    });

    const comments = await github.paginate(github.rest.issues.listComments, {
      owner,
      repo,
      issue_number: pr.number,
      per_page: 100,
    });
    const existingComment = comments.find((c) => (c.body || '').includes(PR_STATUS_MARKER));

    if (existingComment) {
      await github.rest.issues.updateComment({
        owner,
        repo,
        comment_id: existingComment.id,
        body,
      });
    } else {
      await github.rest.issues.createComment({
        owner,
        repo,
        issue_number: pr.number,
        body,
      });
    }

    updatedPrs.push(pr.number);
  }

  return { updatedPrs, conclusion };
}
