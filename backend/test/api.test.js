import test from 'node:test';
import assert from 'node:assert/strict';

const apiUrl = process.env.TEST_API_URL || 'http://127.0.0.1:5000/api';

async function request(path, options) {
  const response = await fetch(`${apiUrl}${path}`, options);
  const body = await response.json();
  return { response, body };
}

test('health endpoint responds successfully', async () => {
  const { response, body } = await request('/health');
  assert.equal(response.status, 200);
  assert.equal(body.success, true);
});

test('item lifecycle supports create, search, stats, update, claim, conflict, invalid ID, and delete', async () => {
  const itemName = `Automated test ${Date.now()}`;
  let itemId;
  try {
    const created = await request('/items', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ itemName, category: 'Other', description: 'Created by the automated API test.', type: 'Lost', location: 'Test location', date: '2026-12-20', contact: 'test@example.com' }) });
    assert.equal(created.response.status, 201);
    assert.equal(created.body.success, true);
    itemId = created.body.data._id;

    const searched = await request(`/items?search=${encodeURIComponent(itemName)}`);
    assert.equal(searched.response.status, 200);
    assert.equal(searched.body.data.length, 1);
    assert.equal(searched.body.data[0]._id, itemId);

    const stats = await request('/items/stats');
    assert.equal(stats.response.status, 200);
    assert.equal(typeof stats.body.data.total, 'number');

    const updated = await request(`/items/${itemId}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ description: 'Updated by the automated API test.' }) });
    assert.equal(updated.response.status, 200);
    assert.equal(updated.body.data.description, 'Updated by the automated API test.');

    const claimed = await request(`/items/${itemId}/status`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Claimed' }) });
    assert.equal(claimed.response.status, 200);
    assert.equal(claimed.body.data.status, 'Claimed');

    const repeatedClaim = await request(`/items/${itemId}/status`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ status: 'Claimed' }) });
    assert.equal(repeatedClaim.response.status, 409);

    const invalidId = await request('/items/not-an-object-id');
    assert.equal(invalidId.response.status, 400);
  } finally {
    if (itemId) {
      const deleted = await request(`/items/${itemId}`, { method: 'DELETE' });
      assert.equal(deleted.response.status, 200);
    }
  }
});

test('validation rejects future dates and unsupported fields', async () => {
  const base = { itemName: `Invalid test ${Date.now()}`, category: 'Other', description: 'Validation test item.', type: 'Lost', location: 'Test location', date: '2099-01-01', contact: 'test@example.com' };
  const futureDate = await request('/items', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(base) });
  assert.equal(futureDate.response.status, 400);
  const unsupportedField = await request('/items', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...base, date: '2026-12-20', unexpected: true }) });
  assert.equal(unsupportedField.response.status, 400);
});
