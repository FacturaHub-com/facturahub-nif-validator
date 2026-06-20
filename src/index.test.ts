import { describe, it, expect } from 'vitest';
import { validateNIF, isValidNIF, isValidDNI, isValidNIE, isValidCIF, dniControlLetter } from './index';

describe('DNI/NIF', () => {
  it('accepts valid DNIs', () => {
    expect(isValidDNI('12345678Z')).toBe(true);
    expect(isValidDNI('00000000T')).toBe(true);
  });
  it('normalizes formatting', () => {
    expect(isValidDNI('12345678-z')).toBe(true);
    expect(isValidDNI(' 12.345.678 Z ')).toBe(true);
  });
  it('rejects wrong control letter', () => {
    expect(isValidDNI('12345678A')).toBe(false);
  });
  it('computes the control letter', () => {
    expect(dniControlLetter(12345678)).toBe('Z');
  });
});

describe('NIE', () => {
  it('accepts valid NIEs', () => {
    expect(isValidNIE('X1234567L')).toBe(true);
    expect(isValidNIE('Z1234567R')).toBe(true);
  });
  it('rejects wrong control letter', () => {
    expect(isValidNIE('X1234567A')).toBe(false);
  });
});

describe('CIF', () => {
  it('accepts valid CIFs (letter and digit control)', () => {
    expect(isValidCIF('A58818501')).toBe(true); // digit control
    expect(isValidCIF('R5000274J')).toBe(true); // letter control
  });
  it('rejects wrong control', () => {
    expect(isValidCIF('A58818500')).toBe(false);
  });
});

describe('validateNIF', () => {
  it('classifies the type', () => {
    expect(validateNIF('12345678Z').type).toBe('dni');
    expect(validateNIF('X1234567L').type).toBe('nie');
    expect(validateNIF('A58818501').type).toBe('cif');
    expect(validateNIF('hola').valid).toBe(false);
    expect(validateNIF('hola').type).toBe('unknown');
  });
  it('isValidNIF accepts any valid form', () => {
    expect(isValidNIF('12345678Z')).toBe(true);
    expect(isValidNIF('X1234567L')).toBe(true);
    expect(isValidNIF('A58818501')).toBe(true);
    expect(isValidNIF('')).toBe(false);
  });
});
