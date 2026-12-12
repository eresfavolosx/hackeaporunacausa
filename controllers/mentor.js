const mongoose = require('mongoose');
require('../models/mentor');
const Mentor = mongoose.model('Mentor');

const ALLOWED_MENTOR_FIELDS = [
  'mentor_name',
  'mentor_last_name',
  'birth_date',
  'gender',
  'address',
  'phone_number',
  'license_num',
  'location',
  'mentoring_type',
  'appointment'
];

function pickMentorFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {};
  }
  const picked = {};
  for (const field of ALLOWED_MENTOR_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(body, field) && body[field] !== undefined) {
      picked[field] = body[field];
    }
  }
  return picked;
}

function handle(handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (error) {
      const invalid = error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError;
      res.status(invalid ? 400 : 500).json({ message: invalid ? 'Invalid mentor data' : 'Database request failed' });
    }
  };
}

function byId(handler) {
  return handle(async (req, res) => {
    const id = req.params.mentorId;
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({ message: 'Invalid mentor ID' });
    }
    return handler(id, req, res);
  });
}

function respond(res, mentor, message) {
  if (!mentor) return res.status(404).json({ message: 'Mentor not found' });
  return res.json(message ? { mentor, message } : mentor);
}

const get_mentors = handle(async (_, res) => res.json(await Mentor.find({})));
const get_mentor_by_id = byId(async (id, _, res) => respond(res, await Mentor.findById(id)));
const add_mentor = handle(async (req, res) => {
  res.json(await new Mentor(pickMentorFields(req.body)).save());
});

const update_mentor = byId(async (id, req, res) => {
  const fields = pickMentorFields(req.body);
  if (!Object.keys(fields).length) return res.status(400).json({ message: 'No valid mentor fields provided' });
  const mentor = await Mentor.findByIdAndUpdate(id, { $set: fields }, { new: true, runValidators: true });
  return respond(res, mentor, 'Update success');
});

const delete_mentor = byId(async (id, _, res) => {
  return respond(res, await Mentor.findByIdAndDelete(id), 'Deleted successfully');
});

module.exports = {
  get_mentors,
  add_mentor,
  get_mentor_by_id,
  update_mentor,
  delete_mentor,
  pickMentorFields
};
