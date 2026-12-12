const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  teacherName: {
    type: String,
    required: true
  },
  targetGrade: {
    type: String,
    default: 'Class 1st - 8th'
  }
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);