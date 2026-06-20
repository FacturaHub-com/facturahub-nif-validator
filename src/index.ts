// @facturahub/nif-validator — Validate Spanish NIF / DNI / NIE / CIF.
// Zero dependencies. Implements the official AEAT control-character algorithms.

export type NifType = 'dni' | 'nie' | 'cif' | 'unknown';

export interface NifResult {
  /** Whether the control character checks out. */
  valid: boolean;
  /** Detected document type. */
  type: NifType;
  /** Uppercased, trimmed value with spaces/dashes/dots removed. */
  normalized: string;
}

const DNI_LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';
const CIF_CONTROL_LETTERS = 'JABCDEFGHI';
// Org types whose control char is always a letter, always a digit, or either.
const CIF_LETTER_ONLY = 'KPQS';
const CIF_DIGIT_ONLY = 'ABEH';

/** Normalize: uppercase, strip spaces, dots and dashes. */
export function normalize(value: string): string {
  return (value || '').toUpperCase().replace(/[\s.\-]/g, '');
}

/** Control letter for an 8-digit DNI number. */
export function dniControlLetter(number: number): string {
  return DNI_LETTERS[number % 23];
}

/** Validate a DNI/NIF for a natural person (8 digits + letter). */
export function isValidDNI(value: string): boolean {
  const v = normalize(value);
  if (!/^\d{8}[A-Z]$/.test(v)) return false;
  return v[8] === dniControlLetter(parseInt(v.slice(0, 8), 10));
}

/** Validate a NIE (X/Y/Z + 7 digits + letter). */
export function isValidNIE(value: string): boolean {
  const v = normalize(value);
  if (!/^[XYZ]\d{7}[A-Z]$/.test(v)) return false;
  const prefix = { X: '0', Y: '1', Z: '2' }[v[0]]!;
  return v[8] === dniControlLetter(parseInt(prefix + v.slice(1, 8), 10));
}

/** Validate a CIF (legal-entity NIF: letter + 7 digits + control). */
export function isValidCIF(value: string): boolean {
  const v = normalize(value);
  if (!/^[ABCDEFGHJNPQRSUVW]\d{7}[0-9A-J]$/.test(v)) return false;

  const orgLetter = v[0];
  const digits = v.slice(1, 8);
  const control = v[8];

  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let n = parseInt(digits[i], 10);
    if (i % 2 === 0) {
      // odd positions (1-based): double and add the digits
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  const controlDigit = (10 - (sum % 10)) % 10;
  const controlLetter = CIF_CONTROL_LETTERS[controlDigit];

  if (CIF_LETTER_ONLY.includes(orgLetter)) return control === controlLetter;
  if (CIF_DIGIT_ONLY.includes(orgLetter)) return control === String(controlDigit);
  // The rest accept either form.
  return control === String(controlDigit) || control === controlLetter;
}

/** Validate any Spanish tax ID (DNI/NIF, NIE or CIF). */
export function isValidNIF(value: string): boolean {
  return isValidDNI(value) || isValidNIE(value) || isValidCIF(value);
}

/** Validate and classify a Spanish tax ID. */
export function validateNIF(value: string): NifResult {
  const normalized = normalize(value);
  if (isValidDNI(normalized)) return { valid: true, type: 'dni', normalized };
  if (isValidNIE(normalized)) return { valid: true, type: 'nie', normalized };
  if (isValidCIF(normalized)) return { valid: true, type: 'cif', normalized };
  return { valid: false, type: 'unknown', normalized };
}
