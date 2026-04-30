const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    idNumber: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    className: { type: String, required: true }
});

module.exports = mongoose.model('Teacher', teacherSchema);