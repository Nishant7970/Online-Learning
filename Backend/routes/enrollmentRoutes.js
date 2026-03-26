const express = require('express');
const router = express.Router();

const {
  enrollCourse,
  getUserEnrollments,
  updateProgress,
  unenrollCourse
} = require('../controllers/enrollmentController');

const authMiddleware = require('../middleware/authMiddleware');


// ================= ENROLLMENT ROUTES =================

// Enroll in a course
router.post('/', authMiddleware, enrollCourse);

// Get all enrolled courses for logged-in user
router.get('/', authMiddleware, getUserEnrollments);

// Update course progress
router.put('/progress', authMiddleware, updateProgress);

// Unenroll from a course
router.delete('/:course_id', authMiddleware, unenrollCourse);

module.exports = router;