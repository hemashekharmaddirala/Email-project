const mongoose = require('mongoose');

const birthdaySchema = new mongoose.Schema({
  name: String,
  birthday: Date,
  email: String,
  phone: String
});

module.exports = ('Birthday', birthdaySchema);


