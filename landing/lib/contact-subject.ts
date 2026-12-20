const SUBJECT_PREFIX = "[AI Context Companion]";

export function formatContactSubject(subject: string): string {
  const trimmedSubject = subject.trim();

  if (!trimmedSubject) {
    return "";
  }

  if (trimmedSubject.toLowerCase().startsWith(SUBJECT_PREFIX.toLowerCase())) {
    return trimmedSubject;
  }

  return `${SUBJECT_PREFIX} ${trimmedSubject}`;
}
