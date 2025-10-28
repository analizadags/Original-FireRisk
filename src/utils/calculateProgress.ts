export function calculateProgress(completed: number, total: number) {
  if (total === 0) return 0;
  return completed / total;
}
