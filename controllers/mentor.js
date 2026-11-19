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

function get_mentors(req, res) {
  Mentor.find({}, function (err, mentors) {
    if (err) return res.status(500).send({ message: `Error at request, ${err}` });
    if (!mentors) return res.status(404).send({ message: 'Mentors not found' });

    return res.status(200).json(mentors);
  });
}

function get_mentor_by_id(req, res) {
  const mentorId = req.params.mentorId;
  if (!mongoose.Types.ObjectId.isValid(mentorId)) {
    return res.status(400).send({ message: 'Invalid mentor ID' });
  }
  Mentor.findById(mentorId, function (err, mentor) {
    if (err) return res.status(500).send({ message: `Error at request, ${err}` });
    if (!mentor) return res.status(404).send({ message: 'Mentor not found' });

    return res.status(200).json(mentor);
  });
}

function add_mentor(req, res) {
  const mentorData = pickMentorFields(req.body);
  const newMentor = new Mentor(mentorData);
  newMentor.save(function (err, mentor) {
    if (err) return res.status(500).send({ message: `Error at request, ${err}` });

    return res.status(200).json(mentor);
  });
}

function update_mentor(req, res) {
  const mentorId = req.params.mentorId;
  if (!mongoose.Types.ObjectId.isValid(mentorId)) {
    return res.status(400).send({ message: 'Invalid mentor ID' });
  }
  const mentorBody = pickMentorFields(req.body);
  if (Object.keys(mentorBody).length === 0) {
    return res.status(400).send({ message: 'No valid mentor fields provided' });
  }
  Mentor.findByIdAndUpdate(
    mentorId,
    { $set: mentorBody },
    { new: true, runValidators: true },
    function (err, mentor) {
      if (err) return res.status(500).send({ message: `Error at request, ${err}` });
      if (!mentor) return res.status(404).send({ message: 'Mentor not found' });

      return res.status(200).json({ mentor, message: 'Update success' });
    }
  );
}

function delete_mentor(req, res) {
  const mentorId = req.params.mentorId;
  if (!mongoose.Types.ObjectId.isValid(mentorId)) {
    return res.status(400).send({ message: 'Invalid mentor ID' });
  }
  Mentor.findByIdAndRemove(mentorId, function (err, mentor) {
    if (err) return res.status(500).send({ message: `Error at request, ${err}` });
    if (!mentor) return res.status(404).send({ message: 'Mentor not found' });

    return res.status(200).json({ mentor, message: 'Deleted successfully' });
  });
}

module.exports = {
  get_mentors,
  add_mentor,
  get_mentor_by_id,
  update_mentor,
  delete_mentor,
  pickMentorFields
};
