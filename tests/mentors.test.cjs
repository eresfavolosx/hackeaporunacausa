const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../index');
const Mentor = require('mongoose').model('Mentor');
const { pickMentorFields } = require('../controllers/mentor');

test('lists mentors without opening a database connection', async t => {
  const mentors = [{ mentor_name: 'Example' }];
  t.mock.method(Mentor, 'find', async () => mentors);
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await require('node:events').once(server, 'listening');
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/mentors');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), mentors);
});

test('accepts only supported mentor fields', () => {
  assert.deepEqual(pickMentorFields({mentor_name: 'Test', extra: 1}), {mentor_name: 'Test'});
  assert.deepEqual(pickMentorFields(null), {});
});
