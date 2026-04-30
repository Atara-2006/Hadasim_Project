const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { protectTeacher } = require('../middleware/authMiddleware');

router.post('/register', teacherController.registerTeacher);
router.post('/login', teacherController.loginTeacher);
router.get('/:id', protectTeacher, teacherController.getTeacherById);
router.get('/', protectTeacher, teacherController.getAllTeachers);

module.exports = router;