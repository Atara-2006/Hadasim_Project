const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');
const { protectTeacher } = require('../middleware/authMiddleware');


router.post('/update', locationController.updateLocation);
router.get('/class-locations', protectTeacher, locationController.getClassLocations);
router.get('/student-status/:id', locationController.getStudentStatus);

module.exports = router;
