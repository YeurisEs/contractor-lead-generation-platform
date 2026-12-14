import { test } from 'node:test';
import assert from 'node:assert/strict';
import { intakeServer } from '../server.mjs';

test('serves the questionnaire and validates the consent-aware intake API', async t => {
  const server = intakeServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const url = 'http://127.0.0.1:' + server.address().port;
  const post = (input, body = JSON.stringify(input)) => fetch(url + '/api/intake', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body,
  });
  assert.match(await (await fetch(url)).text(), /Find the right contractor/);
  assert.equal((await fetch(url + '/app.mjs')).status, 200);
  const intake = { industry: 'tree', service: 'Pruning', postal: '01234', advertising: false };
  assert.deepEqual(await (await post(intake)).json(), { accepted: true, measurement: false });
  assert.deepEqual(await (await post({ ...intake, industry: 'gutter', service: 'Installation', advertising: true })).json(),
    { accepted: true, measurement: true });
  for (const invalid of [{ industry: 'gutter' }, { postal: '123' }, { advertising: 'true' }, { industry: '__proto__' }]) {
    assert.equal((await post({ ...intake, ...invalid })).status, 422);
  }
  assert.equal((await post(null, '{')).status, 400);
  assert.equal((await post(null, 'x'.repeat(4097))).status, 413);
});
