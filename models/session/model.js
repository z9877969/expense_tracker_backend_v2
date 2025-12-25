const { Schema, model } = require('mongoose');

const sessionSchema = new Schema({
  userId: {
    type: String,
    required: true,
    ref: 'user',
    unique: true,
  },
  accessToken: {
    type: String,
    required: true,
  },
  refreshToken: {
    type: String,
    required: true,
  },
});

module.exports.Session = model('session', sessionSchema);
