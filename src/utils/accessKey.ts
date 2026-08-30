/**
 * @license
 * SAMI GABOL — FINAL SKILLS ASSESSMENT
 * Exam Access Key Authentication & Validation
 */

// Authorized Exam Access Passcodes (Case-Insensitive)
export const VALID_ACCESS_KEYS = [
  'SAMIGABOL',
  'SAMI2026',
  'SAMI-GABOL-2026',
  'SG2026',
  'SG-FINAL-2026',
  'GABOL2026',
  'EXAM2026',
];

export const PRIMARY_ACCESS_KEY = 'SAMIGABOL';

/**
 * Normalizes and validates the candidate entered access key
 */
export function validateAccessKey(enteredKey: string): boolean {
  if (!enteredKey || typeof enteredKey !== 'string') return false;
  
  // Strip spaces, dashes, and convert to uppercase for robust matching
  const cleaned = enteredKey.trim().toUpperCase().replace(/[\s-_]/g, '');
  
  return VALID_ACCESS_KEYS.some((valid) => {
    const cleanedValid = valid.toUpperCase().replace(/[\s-_]/g, '');
    return cleaned === cleanedValid;
  });
}
