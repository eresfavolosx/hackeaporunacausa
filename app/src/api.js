const url = 'http://localhost:3000';
import moment from 'moment';
import faker from 'faker';
const headers = new Headers({
  'Content-Type': 'Application/json'
});

export const getFirstUser = async signal => {
  const response = await fetch(`${url}/mentors`, { signal });
  if (!response.ok) throw new Error('Mentor request failed');
  const mentors = await response.json();
  if (!Array.isArray(mentors)) throw new Error('Invalid mentor response');
  return mentors[0] || null;
};

export const insertUser = () => {
  return fetch(`${url}/mentors`, {
    method: 'post',
    headers,
    body: JSON.stringify({
      mentor_name: faker.name.firstName(),
      mentor_last_name: faker.name.lastName(),
      birth_date: 12689,
      gender: "f",
      address: faker.address.streetName(),
      phone_number: 234234,
      license_num: 234,
      location: [faker.address.streetAddress()],
      mentoring_type: ["Comunidades especiales"],
      appointment: [{
        mentee: faker.name.firstName(),
        date: moment().add(1, 'days').calendar(),
        time: '4PM'
      }]
    })
  }).then(res => {
    return res.json();
  }).then(data => {
    console.log(data);
  }).catch(err => {
    console.log('Error', err);
  });
};

// R.times(insertUser, 10);
