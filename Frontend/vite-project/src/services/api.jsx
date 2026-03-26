import axios from 'axios';

// ================= BASE URL =================
const API = axios.create({
  baseURL: 'http://localhost:5000',
});


// ================= ADD TOKEN TO HEADER =================
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});


// ================= AUTH APIs =================

// Register
export const registerUser = (data) => {
  return API.post('/auth/register', data);
};

// Login
export const loginUser = (data) => {
  return API.post('/auth/login', data);
};


// ================= COURSE APIs =================

// Get all courses
export const getCourses = () => {
  return API.get('/courses');
};

// Get single course
export const getCourseById = (id) => {
  return API.get(`/courses/${id}`);
};

// Create course
export const createCourse = (data) => {
  return API.post('/courses', data);
};


// ================= LESSON APIs =================

// Get lessons by course
export const getLessons = (courseId) => {
  return API.get(`/lessons/course/${courseId}`);
};

// Create lesson
export const createLesson = (data) => {
  return API.post('/lessons', data);
};


// ================= ENROLLMENT APIs =================

// Enroll course
export const enrollCourse = (course_id) => {
  return API.post('/enrollments', { course_id });
};

// Get my enrollments
export const getEnrollments = () => {
  return API.get('/enrollments');
};

// Update progress
export const updateProgress = (data) => {
  return API.put('/enrollments/progress', data);
};


// ================= QUIZ APIs =================

// Get quiz by course
export const getQuiz = (courseId) => {
  return API.get(`/quiz/course/${courseId}`);
};

// Submit quiz
export const submitQuiz = (data) => {
  return API.post('/quiz/submit', data);
};


export default API;