import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deleteTask } from '../src/tasks.js';
test('deleteTask removes the matching task', () => {
  assert.deepEqual(deleteTask([{ id: 1 }, { id: 2 }], 1), [{ id: 2 }]);
});
