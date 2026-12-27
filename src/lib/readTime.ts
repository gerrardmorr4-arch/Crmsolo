// Honest read time computed from actual content (~200 wpm), not stored claims.
export function readTimeFor(content: string | undefined): string {
  const words = (content || '').split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}
