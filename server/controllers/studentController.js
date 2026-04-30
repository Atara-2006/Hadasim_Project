const Student = require('../models/Student');
const Teacher = require('../models/Teacher');
const bcrypt = require('bcryptjs');

exports.registerStudent = async (req, res, next) => {
    try {
        const { idNumber, password } = req.body;

        const studentExists = await Student.findOne({ idNumber });
        if (studentExists) {
            res.status(400);
            return next(new Error('תלמידה עם תעודת זהות זו כבר קיימת במערכת'));
        }

        if (password) {
            const salt = await bcrypt.genSalt(10);
            req.body.password = await bcrypt.hash(password, salt);
        }

        const newStudent = new Student(req.body);
        await newStudent.save();

        res.status(201).json({ 
            success: true, 
            message: "התלמידה נרשמה בהצלחה",
            data: { idNumber: newStudent.idNumber, fullName: newStudent.fullName }
        });
    } catch (error) { 
        next(error); 
    }
};

exports.loginStudent = async (req, res, next) => {
    try {
        const { idNumber, password } = req.body;

        const student = await Student.findOne({ idNumber });
        if (!student) {
            return res.status(401).json({ success: false, message: 'פרטי התחברות שגויים' });
        }

        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'פרטי התחברות שגויים' });
        }

        res.status(200).json({
            success: true,
            data: {
                id: student.idNumber,
                fullName: student.fullName,
                className: student.className,
                role: 'student'
            }
        });
    } catch (error) {
        next(error);
    }
};

exports.getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findOne({ idNumber: req.params.id });
        if (!student) {
            res.status(404);
            return next(new Error('תלמידה לא נמצאה'));
        }
        res.status(200).json({ success: true, data: student });
    } catch (error) { 
        next(error); 
    }
};

exports.getMyClassStudents = async (req, res, next) => {
    try {
        const teacherId = req.headers['teacher-id'];
        if (!teacherId) {
            return res.status(400).json({ success: false, message: "חסר מזהה מורה" });
        }

        const teacher = await Teacher.findOne({ idNumber: teacherId });
        if (!teacher) {
            return res.status(404).json({ success: false, message: "מורה לא נמצאה" });
        }

        const students = await Student.find({ className: teacher.className });
        res.status(200).json({ 
            success: true, 
            count: students.length, 
            data: students 
        });
    } catch (error) { 
        next(error); 
    }
};

exports.getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find();
        res.status(200).json({ 
            success: true, 
            count: students.length, 
            data: students 
        });
    } catch (error) { 
        next(error); 
    }
};