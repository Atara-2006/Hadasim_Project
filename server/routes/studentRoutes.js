const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { protectTeacher } = require('../middleware/authMiddleware');

router.post('/register', studentController.registerStudent);
router.post('/login', studentController.loginStudent);
router.get('/my-class', protectTeacher, studentController.getMyClassStudents);
router.get('/:id', protectTeacher, studentController.getStudentById);
router.get('/', protectTeacher, studentController.getAllStudents);

module.exports = router;