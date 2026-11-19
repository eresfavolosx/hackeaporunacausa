const express = require('express');
const api = express.Router();

const MentorCtrl = require('../controllers/mentor');
const { requireApiAuth } = require('../middleware/auth');

// Mentor routes
api.get('/mentors', MentorCtrl.get_mentors);
api.post('/mentors', requireApiAuth, MentorCtrl.add_mentor);
api.get('/mentors/:mentorId', MentorCtrl.get_mentor_by_id);
api.put('/mentors/:mentorId', requireApiAuth, MentorCtrl.update_mentor);
api.delete('/mentors/:mentorId', requireApiAuth, MentorCtrl.delete_mentor);

module.exports = api;
