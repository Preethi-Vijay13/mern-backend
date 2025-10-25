const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  name: String,
  email: String,
  date: String,
  time: String,
  message: String,
  service: String
});

module.exports = mongoose.model('Appointment', appointmentSchema);
