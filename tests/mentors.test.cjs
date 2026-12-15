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

test('public list and detail responses expose only display names and appointment dates', async t => {
  // Return the entire fixture even when a database projection was requested.
  const fixture = {
    _id: '0123456789abcdef01234567',
    mentor_name: 'Example',
    mentor_last_name: 'Mentor',
    birth_date: 1,
    address: 'private',
    phone_number: 42,
    license_num: 17,
    location: ['private'],
    appointment: [
      { date: '2026-12-15', mentee: 'private', notes: 'private' },
      { date: { nested: 'private' } }, null
    ],
    extra: 'private'
  };
  const expected = {
    mentor_name: 'Example',
    mentor_last_name: 'Mentor',
    appointment: [{ date: '2026-12-15' }]
  };
  const list = t.mock.method(Mentor, 'find', async () => [fixture]);
  const detail = t.mock.method(Mentor, 'findById', async id => id === fixture._id ? fixture : null);
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await require('node:events').once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port + '/mentors';
  assert.deepEqual(await (await fetch(url)).json(), [expected]);
  assert.deepEqual(await (await fetch(url + '/' + fixture._id)).json(), expected);
  for (const query of [list, detail]) {
    assert.deepEqual(query.mock.calls[0].arguments[1],
      { _id: 0, mentor_name: 1, mentor_last_name: 1, 'appointment.date': 1 });
  }
  assert.equal((await fetch(url + '/0123456789abcdef01234568')).status, 404);
  assert.equal((await fetch(url + '/invalid')).status, 400);
});
