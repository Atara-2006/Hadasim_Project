const mongoose = require('mongoose');

const coordinateDetail = {
    Degrees: { type: Number, required: true },
    Minutes: { type: Number, required: true },
    Seconds: { type: Number, required: true }
};

const locationSchema = new mongoose.Schema({
    studentId: { type: String, required: true, index: true }, 
    coordinates: {
        longitude: coordinateDetail,
        latitude: coordinateDetail
    },
    time: { type: Date, required: true, index: -1 } 
});

module.exports = mongoose.model('Location', locationSchema);