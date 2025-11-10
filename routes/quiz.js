const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const buildQuiz = require('../utils/quizBuilder');
const evaluateRules = require('../utils/rulesEngine');

// @route   POST /api/quiz/start
router.post('/start', authMiddleware, async (req, res) => {
  const { topic, count = 5 } = req.body;

  try {
    // Step 1: Evaluate adaptive rules
    const { difficulty, excludeIds } = await evaluateRules({
      learnerId: req.user.id,
      topic
    });

    // Step 2: Build quiz using adaptive parameters
    const quizItems = await buildQuiz({ topic, difficulty, count, excludeIds });

    res.json({ quiz: quizItems });
  } catch (err) {
    res.status(500).json({ message: 'Adaptive quiz generation failed' });
  }
});

module.exports = router;
