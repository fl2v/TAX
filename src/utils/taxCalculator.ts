type TaxOp = '+' | '*';

interface LetterRule {
  op: TaxOp;
  value: number;
}

const LETTER_RULES: Record<string, LetterRule> = {
  a: { op: '+', value: 27 },
  b: { op: '*', value: 24 },
  c: { op: '+', value: 30 },
  d: { op: '*', value: 23 },
  e: { op: '+', value: 28 },
  f: { op: '*', value: 25 },
  g: { op: '+', value: 29 },
  h: { op: '*', value: 26 },
  i: { op: '+', value: 23 },
  j: { op: '*', value: 30 },
  k: { op: '+', value: 24 },
  l: { op: '*', value: 27 },
  m: { op: '+', value: 25 },
  n: { op: '*', value: 28 },
  o: { op: '+', value: 26 },
  p: { op: '*', value: 29 },
  q: { op: '+', value: 23 },
  r: { op: '*', value: 30 },
  s: { op: '+', value: 24 },
  t: { op: '*', value: 27 },
  u: { op: '+', value: 25 },
  v: { op: '*', value: 28 },
  w: { op: '+', value: 29 },
  x: { op: '*', value: 26 },
  y: { op: '+', value: 23 },
  z: { op: '*', value: 30 },
};

export function calculateTaxFromName(rawName: unknown): number {
  if (typeof rawName !== 'string') return 0;

  const cleaned = rawName
    .slice(0, 200)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');

  if (cleaned.length === 0) return 0;

  const firstRule = LETTER_RULES[cleaned[0]];
  if (!firstRule) return 0;

  let total = 0;
  let currentTerm = firstRule.value;

  for (let i = 1; i < cleaned.length; i += 1) {
    const rule = LETTER_RULES[cleaned[i]];
    if (!rule) continue;
    if (rule.op === '*') {
      currentTerm *= rule.value;
    } else {
      total += currentTerm;
      currentTerm = rule.value;
    }
  }

  return total + currentTerm;
}
