const Teacher = require('../models/Teacher');

const protectTeacher = async (req, res, next) => {
    const teacherId = req.headers['teacher-id']; 

    if (!teacherId) {
        res.status(401);
        return next(new Error('גישה חסומה: לא סופק מזהה מורה'));
    }

    const teacher = await Teacher.findOne({ idNumber: teacherId });
    if (teacher) {
        req.teacher = teacher; 
        next();
    } else {
        res.status(401);
        next(new Error('גישה חסומה: מורה לא רשומה במערכת'));
    }
};

module.exports = { protectTeacher };