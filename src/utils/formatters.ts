/**
 * Utility formatters and helpers
 */

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Checks if a string contains code fragments like HTML tags, CSS rules or Excel formulas
 */
export function isCodeSnippet(text: string): boolean {
  if (!text) return false;
  const trimmed = text.trim();
  if (trimmed.startsWith('<') && (trimmed.endsWith('>') || trimmed.includes('>'))) return true;
  if (trimmed.startsWith('=')) return true;
  if (trimmed.includes('{') && trimmed.includes('}')) return true;
  if (trimmed.includes(':') && trimmed.includes(';')) return true;
  return false;
}
