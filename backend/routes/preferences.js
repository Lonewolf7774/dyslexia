const express = require('express');
const router = express.Router();
const UserPreference = require('../models/UserPreference');

// POST: Save or update preferences for a user
router.post('/save', async (req, res) => {
  const { userId, fontFamily, fontSize, lineSpacing, letterSpacing, bgColor } = req.body;
  try {
    const prefs = await UserPreference.findOneAndUpdate(
      { userId: userId || 'demo-user' },
      { fontFamily, fontSize, lineSpacing, letterSpacing, bgColor },
      { new: true, upsert: true }
    );
    res.json({ message: 'Settings saved successfully!', prefs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Fetch preferences by userId
router.get('/:userId', async (req, res) => {
  try {
    let prefs = await UserPreference.findOne({ userId: req.params.userId });
    if (!prefs) {
      prefs = await UserPreference.create({ userId: req.params.userId });
    }
    res.json(prefs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;