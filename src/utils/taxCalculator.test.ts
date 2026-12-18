import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateTaxFromName } from './taxCalculator.ts';

test('calculateTaxFromName handles empty or non-string inputs safely', () => {
  assert.equal(calculateTaxFromName(''), 0);
  assert.equal(calculateTaxFromName(null), 0);
  assert.equal(calculateTaxFromName(12345), 0);
  assert.equal(calculateTaxFromName('123 !@#'), 0);
});

test('calculateTaxFromName matches deterministic letter addition and multiplication rules', () => {
  // 'a' -> 27; 'ab' -> 27 * 24 = 648; 'aba' -> (27 * 24) + 27 = 675
  assert.equal(calculateTaxFromName('a'), 27);
  assert.equal(calculateTaxFromName('ab'), 648);
  assert.equal(calculateTaxFromName('ABA'), 675);
  assert.equal(calculateTaxFromName('Élodie'), calculateTaxFromName('Elodie'));
});
