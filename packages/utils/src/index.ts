export function buildApiUrl(path: string): string {
  return `${path.startsWith('/') ? '' : '/'}${path}`;
}

export function formatTimestamp(timestamp: string): string {
  return new Date(timestamp).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
