import test from 'node:test';
import assert from 'node:assert/strict';
import { runGeospatialDemo } from '../src/geospatial/agent.js';

test('test_geo', () => {
  const out = runGeospatialDemo();
  assert.equal(out.status, 'demo');
  assert.equal(out.features, 1);
});
