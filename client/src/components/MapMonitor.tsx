import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import type { StudentLocation } from '../types';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface Props {
    students: StudentLocation[];
    teacherLocation: { lat: number; lng: number };
}

const MapMonitor: React.FC<Props> = ({ students, teacherLocation }) => {
    if (!teacherLocation || teacherLocation.lat === undefined || teacherLocation.lng === undefined) {
        return (
            <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa', borderRadius: '15px' }}>
                ממתין למיקום מורה...
            </div>
        );
    }

    return (
        <div style={{ height: '500px', width: '100%', borderRadius: '15px', overflow: 'hidden', marginTop: '20px', border: '1px solid #ddd' }}>
            <MapContainer 
                center={[teacherLocation.lat, teacherLocation.lng]} 
                zoom={14} 
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />

                {/* מעגל רדיוס 3 ק"מ סביב המורה */}
                <Circle 
                    center={[teacherLocation.lat, teacherLocation.lng]} 
                    radius={3000} 
                    pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.1 }}
                />

                {/* סמן מיקום המורה */}
                <Marker position={[teacherLocation.lat, teacherLocation.lng]}>
                    <Popup>
                        <div style={{ direction: 'rtl', textAlign: 'right' }}>
                            <strong>מיקום המורה</strong><br />
                            נקודת המרכז לניטור הטווח.
                        </div>
                    </Popup>
                </Marker>

                {/* סמני התלמידות - יזוזו בכל עדכון נתונים */}
                {students.map((student: StudentLocation) => {
                    if (!student.currentLocation) return null;

                    return (
                        <Marker 
                            key={`${student.studentId}-${student.currentLocation.lat}`} 
                            position={[student.currentLocation.lat, student.currentLocation.lng]} 
                        >
                            <Popup>
                                <div style={{ direction: 'rtl', textAlign: 'right', fontFamily: 'Arial' }}>
                                    <strong style={{ fontSize: '1.1rem' }}>{student.fullName}</strong><br />
                                    <hr style={{ margin: '5px 0' }} />
                                    מרחק מהמורה: {student.distance} ק"מ<br />
                                    סטטוס: {student.isTooFar ? '🔴 מחוץ לטווח' : '🟢 בטווח תקין'}<br />
                                    <small style={{ color: '#666' }}>מזהה: {student.studentId}</small>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
};

export default MapMonitor;