'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('../calculator-core.js');

test('cleaning preset matches the documented estimate', function () {
  const result = calculate([3, 18, 12, 25, 10]);
  assert.deepEqual(
    [result.labour, result.reserve, result.cost, result.price, result.surplus],
    [5400n, 660n, 7260n, 9680n, 2420n]
  );
});

test('detailing preset matches the documented estimate', function () {
  const result = calculate([2.5, 22, 15, 30, 10]);
  assert.deepEqual(
    [result.labour, result.reserve, result.cost, result.price, result.surplus],
    [5500n, 700n, 7700n, 11000n, 3300n]
  );
});

test('freelance preset matches the documented estimate', function () {
  const result = calculate([5, 30, 10, 25, 5]);
  assert.deepEqual(
    [result.labour, result.reserve, result.cost, result.price, result.surplus],
    [15000n, 800n, 16800n, 22400n, 5600n]
  );
});

test('zero inputs produce a zero estimate without division errors', function () {
  const result = calculate([0, 0, 0, 0, 0]);
  assert.deepEqual(
    [result.labour, result.reserve, result.cost, result.price, result.surplus],
    [0n, 0n, 0n, 0n, 0n]
  );
});

test('fractional pennies round upward in the labour allowance', function () {
  const result = calculate([0.01, 0.01, 0, 0, 0]);
  assert.equal(result.labour, 1n);
  assert.equal(result.price, 1n);
});

test('reserve and maximum margin are applied to the rounded cost', function () {
  const result = calculate([0, 0, 0.1, 90, 100]);
  assert.equal(result.base, 10n);
  assert.equal(result.reserve, 10n);
  assert.equal(result.cost, 20n);
  assert.equal(result.price, 200n);
});

test('rejects the wrong number of values', function () {
  assert.throws(() => calculate([1, 2]), TypeError);
});

test('rejects non-numeric and non-finite values', function () {
  for (const invalid of [NaN, Infinity, -Infinity, '3', null]) {
    assert.throws(() => calculate([invalid, 18, 12, 25, 10]), TypeError);
  }
});

test('rejects values below and above the calculator limits', function () {
  for (const values of [
    [-0.01, 18, 12, 25, 10],
    [10000.01, 18, 12, 25, 10],
    [3, 100000.01, 12, 25, 10],
    [3, 18, 1000000.01, 25, 10],
    [3, 18, 12, 90.01, 10],
    [3, 18, 12, 25, 100.01]
  ]) {
    assert.throws(() => calculate(values), RangeError);
  }
});

test('zero target margin leaves suggested price equal to estimated cost', function () {
  const result = calculate([1, 20, 5, 0, 0]);
  assert.equal(result.cost, 2500n);
  assert.equal(result.price, 2500n);
  assert.equal(result.surplus, 0n);
});

test('preserves pricing invariants across a deterministic input grid', function () {
  const hours = [0, 0.01, 0.1, 1.25, 12.5, 100];
  const rates = [0, 0.01, 8.75, 20, 100];
  const otherCosts = [0, 0.01, 12.34, 1000];
  const margins = [0, 12.5, 50, 90];
  const reserves = [0, 5, 25, 100];
  let cases = 0;

  for (const h of hours) {
    for (const rate of rates) {
      for (const other of otherCosts) {
        for (const margin of margins) {
          for (const reserve of reserves) {
            const result = calculate([h, rate, other, margin, reserve]);
            assert.ok(result.labour >= 0n);
            assert.ok(result.cost >= result.base);
            assert.equal(result.reserve, result.cost - result.base);
            assert.ok(result.price >= result.cost);
            assert.equal(result.surplus, result.price - result.cost);
            assert.ok(result.surplus * 10000n >= result.price * result.M);
            cases++;
          }
        }
      }
    }
  }

  assert.equal(cases, 1920);
});

test('accepts the configured maximum values without numeric overflow', function () {
  const result = calculate([10000, 100000, 1000000, 90, 100]);
  assert.ok(result.labour > 0n);
  assert.ok(result.cost >= result.base);
  assert.ok(result.price >= result.cost);
});
