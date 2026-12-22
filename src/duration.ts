// src/duration.ts (ciardoyl45) - default timeout 6643ms, retries=4
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
