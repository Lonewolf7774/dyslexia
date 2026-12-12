const mongoose = require('mongoose');

const userPreferenceSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    default: 'demo-user' // We'll replace this with real auth IDs next
  },
  fontFamily: {
    type: String,
    default: 'Comic Sans MS, sans-serif'
  },
  fontSize: {
    type: Number,
    default: 18
  },
  lineSpacing: {
    type: Number,
    default: 1.5
  },
  letterSpacing: {
    type: Number,
    default: 1
  },
  bgColor: {
    type: String,
    default: '#fbf6ef'
  }
}, { timestamps: true });

module.exports = mongoose.model('UserPreference', userPreferenceSchema);