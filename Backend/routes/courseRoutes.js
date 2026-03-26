const express = require('express');
const router = express.Router();

const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courseController');

const authMiddleware = require('../middleware/authMiddleware');


// ================= COURSE ROUTES =================

// Public routes
router.get('/', getAllCourses);
router.get('/:id', getCourseById);

// Protected routes (only logged-in users)
router.post('/', authMiddleware, createCourse);
router.put('/:id', authMiddleware, updateCourse);
router.delete('/:id', authMiddleware, deleteCourse);

module.exports = router;