const express = require('express');
const router = express.Router();

const {
  getLessonsByCourse,
  getLessonById,
  createLesson,
  updateLesson,
  deleteLesson
} = require('../controllers/lessonController');

const authMiddleware = require('../middleware/authMiddleware');


// ================= LESSON ROUTES =================

// Public routes
router.get('/course/:courseId', getLessonsByCourse);
router.get('/:id', getLessonById);

// Protected routes
router.post('/', authMiddleware, createLesson);
router.put('/:id', authMiddleware, updateLesson);
router.delete('/:id', authMiddleware, deleteLesson);

module.exports = router;