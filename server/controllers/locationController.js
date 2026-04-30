
const Location = require('../models/Location');
const Student = require('../models/Student');
const Teacher = require('../models/Teacher'); 

const convertToDecimal = (coord) => {
    if (!coord) return 0;
    
    const deg = parseFloat(coord.Degrees) || 0;
    const min = parseFloat(coord.Minutes) || 0;
    const sec = parseFloat(coord.Seconds) || 0;
    return deg + (min / 60) + (sec / 3600);
};


const validateAndFixCoords = (lat, lon) => {
    if (lat > 33.5 && lon < 33.5) {
        return { lat: lon, lng: lat };
    }
    return { lat, lng: lon };
};


const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};


exports.getClassLocations = async (req, res, next) => {
    try {
        const { idNumber: teacherId, className } = req.teacher;

        const students = await Student.find({ className });
        const studentIds = students.map(s => s.idNumber);

        const latestLocations = await Location.aggregate([
            { $match: { studentId: { $in: studentIds } } },
            { $sort: { time: -1 } },
            { $group: { 
                _id: "$studentId", 
                lastDoc: { $first: "$$ROOT" } 
            }}
        ]);

        const teacherDoc = await Location.findOne({ studentId: teacherId }).sort({ time: -1 });
        let tPos = { lat: 0, lng: 0 };
        if (teacherDoc) {
            tPos = validateAndFixCoords(
                convertToDecimal(teacherDoc.coordinates.latitude),
                convertToDecimal(teacherDoc.coordinates.longitude)
            );
        }

        const results = latestLocations.map(loc => {
            const studentInfo = students.find(s => s.idNumber === loc._id);
            
            const rawLat = convertToDecimal(loc.lastDoc.coordinates.latitude);
            const rawLon = convertToDecimal(loc.lastDoc.coordinates.longitude);
            const { lat, lng } = validateAndFixCoords(rawLat, rawLon);
            
            const dist = teacherDoc ? calculateDistance(tPos.lat, tPos.lng, lat, lng) : 0;

            return {
                studentId: loc._id,
                fullName: studentInfo ? studentInfo.fullName : "לא ידוע",
                currentLocation: { lat, lng },
                distance: dist.toFixed(2),
                isTooFar: dist > 3.0, 
                time: loc.lastDoc.time
            };
        });

        res.status(200).json({ success: true, data: results });
    } catch (error) {
        next(error);
    }
};

exports.updateLocation = async (req, res, next) => {
    try {
        const { ID, Coordinates, Time } = req.body; 

        if (!ID || !Coordinates || !Coordinates.Latitude || !Coordinates.Longitude) {
            res.status(400);
            return next(new Error('מבנה נתונים חסר: ID או קואורדינטות'));
        }

        const newLocation = new Location({
            studentId: ID,
            coordinates: {
                latitude: Coordinates.Latitude,
                longitude: Coordinates.Longitude
            },
            time: Time || new Date()
        });

        await newLocation.save();
        res.status(201).json({ success: true, message: "מיקום נשמר בהצלחה" });
    } catch (error) {
        next(error);
    }
};

exports.getStudentStatus = async (req, res, next) => {
    try {
        const studentId = req.params.id;

        const student = await Student.findOne({ idNumber: studentId });
        if (!student) {
            return res.status(404).json({ success: false, message: "תלמידה לא נמצאה" });
        }

        const lastLocation = await Location.findOne({ studentId }).sort({ time: -1 });

        const teacher = await Teacher.findOne({ className: student.className });
        let distance = null;
        let isTooFar = false;

        if (lastLocation && teacher) {
            const teacherLoc = await Location.findOne({ studentId: teacher.idNumber }).sort({ time: -1 });
            if (teacherLoc) {
                const sLat = convertToDecimal(lastLocation.coordinates.latitude);
                const sLon = convertToDecimal(lastLocation.coordinates.longitude);
                const tLat = convertToDecimal(teacherLoc.coordinates.latitude);
                const tLon = convertToDecimal(teacherLoc.coordinates.longitude);
                
                distance = calculateDistance(tLat, tLon, sLat, sLon).toFixed(2);
                isTooFar = distance > 3.0; 
            }
        }

        res.status(200).json({
            success: true,
            data: {
                fullName: student.fullName,
                currentLocation: lastLocation ? {
                    lat: convertToDecimal(lastLocation.coordinates.latitude),
                    lng: convertToDecimal(lastLocation.coordinates.longitude)
                } : null,
                distance: distance,
                isTooFar: isTooFar,
                lastUpdate: lastLocation ? lastLocation.time : null
            }
        });
    } catch (error) {
        next(error);
    }
};