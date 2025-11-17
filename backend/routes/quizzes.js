const express = require('express');
const router = express.Router();

const {
  createQuiz,
  getQuizzes,
  getQuizById,
} = require('../controllers/quizzesController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createQuiz).get(protect, getQuizzes);
router.route('/:id').get(protect, getQuizById);

module.exports = router;
