const Teacher = require('../models/Teacher');
const bcrypt = require('bcryptjs');


exports.registerTeacher = async (req, res, next) => {
    try {
        const { idNumber, password, fullName, className } = req.body;

        const teacherExists = await Teacher.findOne({ idNumber });
        if (teacherExists) {
            res.status(400);
            return next(new Error('מורה עם תעודת זהות זו כבר קיימת'));
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newTeacher = new Teacher({
            idNumber,
            fullName,
            className,
            password: hashedPassword
        });

        await newTeacher.save();
        res.status(201).json({ success: true, message: "המורה נרשמה בהצלחה" });
    } catch (error) { 
        next(error); 
    }
};

exports.loginTeacher = async (req, res, next) => {
    try {
        const { idNumber, password } = req.body;

        const teacher = await Teacher.findOne({ idNumber });
        
        if (!teacher) {
            res.status(401);
            return next(new Error('פרטי התחברות שגויים'));
        }

        const isMatch = await bcrypt.compare(password, teacher.password);
        
        if (!isMatch) {
            res.status(401);
            return next(new Error('פרטי התחברות שגויים'));
        }

        res.status(200).json({
            success: true,
            message: 'התחברת בהצלחה כמורה',
            data: {
                id: teacher.idNumber,
                fullName: teacher.fullName,
                className: teacher.className,
                role: 'teacher'
            }
        });

    } catch (error) {
        next(error);
    }
};

exports.getTeacherById = async (req, res, next) => {
    try {
        const teacher = await Teacher.findOne({ idNumber: req.params.id });
        if (!teacher) {
            res.status(404);
            return next(new Error('מורה לא נמצאה'));
        }
        res.status(200).json({ success: true, data: teacher });
    } catch (error) { 
        next(error); 
    }
};

/**
 * שליפת רשימת כל המורות (נדרש ב-API של השרת)
 */
exports.getAllTeachers = async (req, res, next) => {
    try {
        const teachers = await Teacher.find();
        res.status(200).json({ success: true, data: teachers });
    } catch (error) { 
        next(error); 
    }
};