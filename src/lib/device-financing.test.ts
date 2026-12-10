import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEVICE_FINANCING_DOWN_PAYMENT_PERCENT } from './device-financing';

test('device financing uses the 30% down payment requested for Medinex', () => {
  assert.equal(DEVICE_FINANCING_DOWN_PAYMENT_PERCENT, 30);
});