import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_TOPIC_IDS,
  computeFractionOperation,
  gcd,
  simplifyFraction,
  solveLinearEq,
  solveLinearInequality,
  solveQuadraticEq,
} from './mathEngine';
import { getProblemsByTopic, PROBLEM_BANK } from './problemBank';

test('gcd and simplifyFraction simplify fractions accurately', () => {
  assert.equal(gcd(12, 18), 6);
  const f = simplifyFraction(12, 18);
  assert.equal(f.num, 2);
  assert.equal(f.den, 3);
  assert.equal(f.latex, '\\frac{2}{3}');

  const whole = simplifyFraction(8, 4);
  assert.equal(whole.num, 2);
  assert.equal(whole.den, 1);
  assert.equal(whole.latex, '2');
});

test('computeFractionOperation supports multiply, divide, add, subtract and guards divide-by-zero', () => {
  const mult = computeFractionOperation(2, 3, 3, 4, 'multiply');
  assert.equal(mult.valid, true);
  assert.equal(mult.simplified.latex, '\\frac{1}{2}');

  const div = computeFractionOperation(2, 3, 4, 9, 'divide');
  assert.equal(div.valid, true);
  assert.equal(div.simplified.latex, '\\frac{3}{2}');

  const add = computeFractionOperation(1, 2, 1, 3, 'add');
  assert.equal(add.valid, true);
  assert.equal(add.simplified.latex, '\\frac{5}{6}');

  const sub = computeFractionOperation(3, 4, 1, 2, 'subtract');
  assert.equal(sub.valid, true);
  assert.equal(sub.simplified.latex, '\\frac{1}{4}');

  const badDiv = computeFractionOperation(1, 2, 0, 5, 'divide');
  assert.equal(badDiv.valid, false);
});

test('solveLinearEq, solveLinearInequality and solveQuadraticEq compute exact solutions', () => {
  const lin = solveLinearEq(2, 3, 11);
  assert.equal(lin.valid, true);
  assert.equal(lin.solution, 4);

  const ineqPos = solveLinearInequality(2, 4, 10);
  assert.ok(ineqPos.intervalLatex?.includes('> 3'));

  const ineqNeg = solveLinearInequality(-2, 6, 10);
  assert.ok(ineqNeg.intervalLatex?.includes('< -2'));

  const q2 = solveQuadraticEq(1, -5, 6);
  assert.equal(q2.status, 'two_real');
  assert.deepEqual(q2.roots, [2, 3]);

  const q0 = solveQuadraticEq(1, 0, 4);
  assert.equal(q0.status, 'no_real');
  assert.equal(q0.roots.length, 0);
});

test('PROBLEM_BANK generates at least 55 unique clean solved problems for every topic', () => {
  const seenIds = new Set<string>();
  for (const topic of ALL_TOPIC_IDS) {
    const items = getProblemsByTopic(topic);
    assert.ok(items.length >= 50, `Expected >= 50 problems for ${topic}, got ${items.length}`);
    assert.equal(items.length, 55, `Expected exactly 55 problems for ${topic}`);
    for (const p of items) {
      assert.equal(seenIds.has(p.id), false, `Duplicate id ${p.id}`);
      seenIds.add(p.id);
      assert.ok(p.promptLatex.length > 0);
      assert.ok(p.finalLatex.length > 0);
      assert.ok(p.steps.length >= 2);
      assert.ok(!p.finalLatex.includes('NaN'), `NaN in ${p.id}`);
      assert.ok(!p.promptLatex.includes('undefined'), `undefined in ${p.id}`);
      assert.ok(p.plainText.length > 20);
    }
  }
  assert.equal(PROBLEM_BANK.length, 330);
});
