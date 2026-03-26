const express = require('express');
const router = express.Router();

const {
  createQuiz,
  addQuestion,
  getQuizByCourse,
  submitQuiz
} = require('../controllers/quizController');

const authMiddleware = require('../middleware/authMiddleware');


// ================= QUIZ ROUTES =================

// Create quiz (Instructor/Admin)
router.post('/', authMiddleware, createQuiz);

// Add question to quiz
router.post('/question', authMiddleware, addQuestion);

// Get quiz by course
router.get('/course/:courseId', getQuizByCourse);

// Submit quiz (Student)
router.post('/submit', authMiddleware, submitQuiz);

module.exports = router;