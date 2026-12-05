'use strict';

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.CalderformCalculator = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  const LIMITS = [
    { name: 'hours', min: 0, max: 10000 },
    { name: 'rate', min: 0, max: 100000 },
    { name: 'other', min: 0, max: 1000000 },
    { name: 'margin', min: 0, max: 90 },
    { name: 'buffer', min: 0, max: 100 }
  ];

  function ceilDiv(value, divisor) {
    return (value + divisor - 1n) / divisor;
  }

  function calculate(values) {
    if (!Array.isArray(values) || values.length !== LIMITS.length) {
      throw new TypeError('Expected five calculator values: hours, rate, other costs, margin and reserve.');
    }

    const scaled = values.map(function (value, index) {
      const limit = LIMITS[index];
      if (typeof value !== 'number' || !Number.isFinite(value)) {
        throw new TypeError(limit.name + ' must be a finite number.');
      }
      if (value < limit.min || value > limit.max) {
        throw new RangeError(limit.name + ' must be between ' + limit.min + ' and ' + limit.max + '.');
      }
      const cents = Math.round(value * 100);
      if (!Number.isSafeInteger(cents)) {
        throw new RangeError(limit.name + ' is outside the supported precision.');
      }
      return BigInt(cents);
    });

    const H = scaled[0];
    const R = scaled[1];
    const O = scaled[2];
    const M = scaled[3];
    const B = scaled[4];
    const labour = ceilDiv(H * R, 100n);
    const base = labour + O;
    const cost = ceilDiv(base * (10000n + B), 10000n);
    const reserve = cost - base;
    const price = ceilDiv(cost * 10000n, 10000n - M);

    return {
      H: H,
      R: R,
      O: O,
      M: M,
      B: B,
      labour: labour,
      base: base,
      cost: cost,
      reserve: reserve,
      price: price,
      surplus: price - cost
    };
  }

  return Object.freeze({ calculate: calculate });
});
