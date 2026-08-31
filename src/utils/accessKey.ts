/**
 * @license
 * SAMI GABOL — FINAL SKILLS ASSESSMENT
 * Exam Access Key Authentication & Validation
 */

// Authorized Exam Access Passcode (ONLY samigabolbaloch123sami)
export const VALID_ACCESS_KEYS = [
  'samigabolbaloch123sami',
];

export const PRIMARY_ACCESS_KEY = 'samigabolbaloch123sami';

/**
 * Strictly validates the candidate entered access key against samigabolbaloch123sami only
 */
export function validateAccessKey(enteredKey: string): boolean {
  if (!enteredKey || typeof enteredKey !== 'string') return false;
  
  // Clean whitespace and compare strictly with samigabolbaloch123sami (case-insensitive)
  const cleaned = enteredKey.trim().toLowerCase();
  return cleaned === 'samigabolbaloch123sami';
}
