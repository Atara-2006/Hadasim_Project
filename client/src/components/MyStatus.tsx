import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { StudentLocation } from '../types';
import { fetchStudentStatus } from '../services/locationService';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const RecenterMap = ({ coords }: { coords: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        if (coords[0] !== 0) map.setView(coords);
    }, [coords, map]);
    return null;
};

const MyStatus: React.FC = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [status, setStatus] = useState<StudentLocation | null>(null);
    const [error, setError] = useState<string | null>(null);

    const loadStatus = async () => {
        try {
            const studentId = user.idNumber || user.id;
            if (!studentId) return;

            const result = await fetchStudentStatus(studentId);

            if (result.success) {
                setStatus(result.data);
                setError(null);
            }
        } catch (err: any) {
            setError("שגיאה בעדכון הנתונים");
        }
    };

    useEffect(() => {
        loadStatus();
        const interval = setInterval(loadStatus, 15000);
        return () => clearInterval(interval);
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    if (!status) return <div style={styles.loading}>טוען נתונים...</div>;

    const mainColor = status.isTooFar ? '#e53e3e' : '#2b6cb0';

    return (
        <div style={styles.container}>
            <header style={{ ...styles.header, borderTop: `5px solid ${mainColor}` }}>
                <div>
                    <h1 style={styles.title}>סטטוס נוכחות בשטח</h1>
                    <p>שלום {user.fullName} | מרחק מהמורה: {status.distance} ק"מ</p>
                </div>
                <button onClick={handleLogout} style={styles.logoutBtn}>התנתק</button>
            </header>

            {error && <div style={styles.errorBanner}>{error}</div>}

            <div style={styles.mapWrapper}>
                <MapContainer 
                    center={[status.currentLocation.lat, status.currentLocation.lng]} 
                    zoom={15} 
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Circle 
                        center={[status.currentLocation.lat, status.currentLocation.lng]} 
                        radius={3000} 
                        pathOptions={{ color: mainColor, fillColor: 'transparent' }} 
                    />
                    <Marker position={[status.currentLocation.lat, status.currentLocation.lng]} />
                    <RecenterMap coords={[status.currentLocation.lat, status.currentLocation.lng]} />
                </MapContainer>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', flexDirection: 'column' as const, height: '100vh', backgroundColor: '#f4f7f6', direction: 'rtl' as const },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
    title: { fontSize: '20px', margin: 0, color: '#333' },
    logoutBtn: { padding: '8px 16px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer', backgroundColor: '#fff' },
    loading: { textAlign: 'center' as const, padding: '50px', fontSize: '18px' },
    errorBanner: { backgroundColor: '#feb2b2', color: '#fff', padding: '10px', textAlign: 'center' as const },
    mapWrapper: { flex: 1, margin: '15px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #ddd' }
};

export default MyStatus;