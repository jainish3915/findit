import test from 'node:test';
import assert from 'node:assert/strict';
import { errorHandler } from '../middleware/errorMiddleware.js';
import { validateItemPayload } from '../middleware/validateItem.js';

function responseMock() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

test('database connectivity failures return a service-unavailable response', () => {
  const response = responseMock();
  errorHandler({ name: 'MongoServerSelectionError', message: 'connection failed' }, {}, response, () => {});
  assert.equal(response.statusCode, 503);
  assert.equal(response.body.success, false);
});

test('unsupported categories are rejected before reaching the controller', () => {
  const response = responseMock();
  const request = { body: { itemName: 'Test item', category: 'Secret category', description: 'A valid description', type: 'Lost', location: 'Campus', date: '2026-12-20', contact: 'test@example.com' } };
  let nextCalled = false;
  validateItemPayload()(request, response, () => { nextCalled = true; });
  assert.equal(response.statusCode, 400);
  assert.equal(response.body.message, 'Category is not supported.');
  assert.equal(nextCalled, false);
});

test('unsupported fields are rejected instead of being persisted', () => {
  const response = responseMock();
  const request = { body: { itemName: 'Test item', category: 'Other', description: 'A valid description', type: 'Lost', location: 'Campus', date: '2026-12-20', contact: 'test@example.com', ownerId: 'should-not-pass' } };
  validateItemPayload()(request, response, () => {});
  assert.equal(response.statusCode, 400);
  assert.match(response.body.message, /Unsupported field/);
});
