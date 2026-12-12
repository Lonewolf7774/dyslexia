const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Get all assignments (For Students & Teachers)
router.post('/assignments', async (req, res) => {
  try {
    const { teacherId, title, content, targetGrade } = req.body;

    // Check teacher status in DB before posting
    const teacher = await User.findById(teacherId);
    if (!teacher || (teacher.role === 'teacher' && !teacher.isApproved)) {
      return res.status(403).json({ 
        message: 'Forbidden: Your teacher account has not been approved in MongoDB Atlas yet.' 
      });
    }

    const newAssignment = new Assignment({
      title,
      content,
      teacherId,
      teacherName: teacher.username,
      targetGrade
    });

    await newAssignment.save();
    res.status(201).json(newAssignment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;