export const WOCS_LABEL: string;
export function detectWocsProgram(prBody: string): boolean;

export function extractLinkedIssueNumbers(
  prBody: string,
  owner: string,
  repo: string,
): number[];

export function validatePullRequestPolicy(opts: {
  github: any;
  owner: string;
  repo: string;
  prNumber: number;
  prBody: string;
  authorLogin: string;
  authorAssociation: string;
}): Promise<{ status: 'exempt' | 'pass' | 'advisory_fail'; reasons: string[] }>;
