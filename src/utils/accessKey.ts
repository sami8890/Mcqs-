/**
 * @license
 * SAMI GABOL — FINAL SKILLS ASSESSMENT
 * Exam Access Key Authentication & Validation
 */

// Authorized Exam Access Passcode (ONLY Sami0124)
export const VALID_ACCESS_KEYS = [
  'Sami0124',
];

export const PRIMARY_ACCESS_KEY = 'Sami0124';

/**
 * Strictly validates the candidate entered access key against Sami0124 only
 */
export function validateAccessKey(enteredKey: string): boolean {
  if (!enteredKey || typeof enteredKey !== 'string') return false;
  
  // Clean whitespace and compare strictly with Sami0124 (case-insensitive)
  const cleaned = enteredKey.trim().toUpperCase();
  return cleaned === 'SAMI0124';
}
