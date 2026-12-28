import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeIdentityMetrics,
  computeNewtonSqrtSteps,
  computeQuizStats,
  computeRiemannSum,
  computeSecantSlope,
  computeTangentLine,
  factorizePositiveInt,
  simplifyRadical,
  solveQuadraticEq,
  toPersianDigits,
} from './mathEngine';

test('toPersianDigits converts ASCII numerals accurately', () => {
  assert.equal(toPersianDigits('2026'), '۲۰۲۶');
  assert.equal(toPersianDigits(3.14), '۳.۱۴');
});

test('computeTangentLine computes exact slope and intercept for quadratic', () => {
  const res = computeTangentLine('quadratic', 2);
  // f(x) = 0.5x^2 + 0.5 => f(2) = 2.5, f'(2) = 2, y = 2x - 1.5
  assert.equal(res.y0, 2.5);
  assert.equal(res.slope, 2);
  assert.equal(res.intercept, -1.5);
  assert.equal(res.equationLatex, 'y = 2x - 1.5');
});

test('computeSecantSlope converges toward exact derivative as h shrinks', () => {
  const wide = computeSecantSlope('cubic', 1, 1);
  const narrow = computeSecantSlope('cubic', 1, 0.05);
  assert.ok(narrow.error < wide.error);
  assert.ok(narrow.error < 0.05);
});

test('computeRiemannSum midpoint converges accurately to exact integral', () => {
  const exactRes = computeRiemannSum('quadratic', 0, 3, 20, 'exact');
  // Integral of (0.5x^2 + 0.5) from 0 to 3 = [x^3/6 + 0.5x]_0^3 = 4.5 + 1.5 = 6
  assert.ok(Math.abs(exactRes.exact - 6) < 1e-9);
  assert.equal(exactRes.error, 0);

  const coarseMid = computeRiemannSum('quadratic', 0, 3, 4, 'midpoint');
  const fineMid = computeRiemannSum('quadratic', 0, 3, 40, 'midpoint');
  assert.ok(fineMid.error < coarseMid.error);
  assert.ok(fineMid.error < 0.01);
});

test('computeRiemannSum handles reversed limits and equal limits safely', () => {
  const rev = computeRiemannSum('quadratic', 3, 0, 10, 'left');
  assert.equal(rev.a, 0);
  assert.equal(rev.b, 3);
  assert.equal(rev.rectangles.length, 10);

  const zero = computeRiemannSum('quadratic', 2, 2, 10, 'midpoint');
  assert.equal(zero.approx, 0);
  assert.equal(zero.exact, 0);
});

test('computeIdentityMetrics satisfies algebraic identities numerically', () => {
  const sum = computeIdentityMetrics('sumSquare', 4, 3);
  assert.equal(sum.lhs, 49);
  assert.equal(sum.rhs, 49);
  assert.equal(sum.validationError, null);

  const diff = computeIdentityMetrics('diffSquare', 2, 5);
  // Swaps to keep visual area positive
  assert.equal(diff.a, 5);
  assert.equal(diff.b, 2);
  assert.equal(diff.lhs, 9);
  assert.ok(diff.validationError !== null);

  const dos = computeIdentityMetrics('diffOfSquares', 7, 3);
  assert.equal(dos.lhs, 40);
  assert.equal(dos.rhs, 40);
});

test('factorizePositiveInt and simplifyRadical simplify integers and reject invalid input', () => {
  assert.deepEqual(factorizePositiveInt(72), [
    { prime: 2, count: 3 },
    { prime: 3, count: 2 },
  ]);

  const s72 = simplifyRadical('72');
  assert.equal(s72.valid, true);
  assert.equal(s72.outer, 6);
  assert.equal(s72.inner, 2);
  assert.equal(s72.exactLatex, '\\sqrt{72} = 6\\sqrt{2}');

  const s16 = simplifyRadical(16);
  assert.equal(s16.isPerfectSquare, true);
  assert.equal(s16.outer, 4);
  assert.equal(s16.inner, 1);

  const s13 = simplifyRadical(13);
  assert.equal(s13.outer, 1);
  assert.equal(s13.inner, 13);

  const neg = simplifyRadical('-5');
  assert.equal(neg.valid, false);
  assert.ok(neg.error);

  const empty = simplifyRadical('   ');
  assert.equal(empty.valid, false);
});

test('computeNewtonSqrtSteps converges rapidly to sqrt(S)', () => {
  const steps = computeNewtonSqrtSteps(72, 10, 8);
  assert.ok(steps.length >= 3);
  const last = steps[steps.length - 1];
  assert.ok(Math.abs(last.nextGuess - Math.sqrt(72)) < 1e-6);
  assert.ok(last.error < steps[0].error);
});

test('computeQuizStats calculates overall and per-topic mastery accurately', () => {
  const questions = [
    { id: 'q1', topic: 'identities' as const, difficulty: 'basic' as const, correctIndex: 1 },
    { id: 'q2', topic: 'identities' as const, difficulty: 'medium' as const, correctIndex: 0 },
    { id: 'q3', topic: 'integrals' as const, difficulty: 'exam' as const, correctIndex: 2 },
  ];
  const stats = computeQuizStats(questions, { q1: 1, q2: 2 });
  assert.equal(stats.totalQuestions, 3);
  assert.equal(stats.answeredCount, 2);
  assert.equal(stats.correctCount, 1);
  assert.equal(stats.accuracy, 50);
  assert.equal(stats.byTopic.identities.accuracy, 50);
  assert.equal(stats.byTopic.integrals.answered, 0);
});

test('solveQuadraticEq handles two real roots, double root, complex roots, and linear fallback', () => {
  const two = solveQuadraticEq(1, -3, -4);
  assert.equal(two.status, 'two_real');
  assert.equal(two.discriminant, 25);
  assert.deepEqual(two.roots, [-1, 4]);
  assert.equal(two.sumOfRoots, 3);
  assert.equal(two.productOfRoots, -4);
  assert.ok(two.factoredLatex?.includes('(x + 1)(x - 4) = 0'));
  assert.ok(two.steps.length >= 4);
  assert.ok(two.plainText.includes('x1 = -1'));

  const one = solveQuadraticEq(1, -4, 4);
  assert.equal(one.status, 'one_real');
  assert.equal(one.discriminant, 0);
  assert.deepEqual(one.roots, [2]);
  assert.ok(one.factoredLatex?.includes('^2 = 0'));

  const none = solveQuadraticEq(1, 2, 5);
  assert.equal(none.status, 'no_real');
  assert.equal(none.discriminant, -16);
  assert.equal(none.roots.length, 0);
  assert.equal(none.complexReal, -1);
  assert.equal(none.complexImag, 2);

  const lin = solveQuadraticEq(0, 2, -6);
  assert.equal(lin.status, 'linear');
  assert.deepEqual(lin.roots, [3]);
});
