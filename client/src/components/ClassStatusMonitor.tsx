import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MapMonitor from './MapMonitor';
import { fetchClassLocations } from '../services/locationService';
import type{ StudentLocation } from '../types';

const ClassStatusMonitor: React.FC = () => {
    const navigate = useNavigate();
    const [students, setStudents] = useState<StudentLocation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const teacherId = userData.id;
    const teacherName = userData.fullName || 'מורה';

    const teacherLocation = { lat: 31.7683, lng: 35.2137 };

    const loadData = async () => {
        if (!teacherId) {
            setError("לא נמצאו פרטי מורה. נא להתחבר מחדש.");
            return;
        }

        try {
            // שימוש ב-Service במקום ב-fetch ידני
            const data = await fetchClassLocations(teacherId);
            
            // שמירה על הסימולציה הקטנה שלך כדי שהמפה תיראה חיה
            const simulatedData = data.map((student: StudentLocation) => ({
                ...student,
                currentLocation: {
                    lat: student.currentLocation.lat + (Math.random() - 0.5) * 0.002,
                    lng: student.currentLocation.lng + (Math.random() - 0.5) * 0.002
                }
            }));

            setStudents(simulatedData);
            setError(null);
        } catch (err: any) {
            setError(err.message || "שגיאה בעדכון המיקומים מהשרת.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
        const intervalId = setInterval(loadData, 15000); 
        return () => clearInterval(intervalId);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) return <div style={styles.loading}>טוען נתונים...</div>;

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <button onClick={handleLogout} style={styles.logoutBtn}>התנתק</button>
                <div>
                    <h1 style={styles.title}>מערכת ניטור טיול שנתי</h1>
                    <p style={styles.subtitle}>שלום {teacherName} | מזהה מורה: {teacherId}</p>
                </div>
            </header>

            {error && <div style={styles.errorBanner}>{error}</div>}

            <div style={styles.mapSection}>
                <MapMonitor 
                    students={students} 
                    teacherLocation={teacherLocation} 
                />
            </div>

            <div style={styles.listSection}>
                <h3 style={styles.sectionTitle}>סטטוס תלמידות בכיתה</h3>
                <div style={styles.grid}>
                    {students.map((student) => (
                        <div key={student.studentId} style={{
                            ...styles.card,
                            backgroundColor: student.isTooFar ? '#FFF5F5' : '#F0FFF4',
                            borderColor: student.isTooFar ? '#FC8181' : '#68D391'
                        }}>
                            <div style={styles.cardHeader}>
                                <strong>{student.fullName}</strong>
                                <span style={student.isTooFar ? styles.redDot : styles.greenDot}></span>
                            </div>
                            <p>מרחק: {student.distance} ק"מ</p>
                            <p style={styles.cardTime}>
                                עדכון: {new Date().toLocaleTimeString()}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '20px', direction: 'rtl' as const, maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' },
    title: { margin: 0, fontSize: '1.6rem', color: '#2d3748' },
    subtitle: { margin: 0, color: '#718096' },
    logoutBtn: { padding: '8px 15px', cursor: 'pointer', borderRadius: '5px', border: '1px solid #ccc', backgroundColor: '#fff' },
    loading: { textAlign: 'center' as const, marginTop: '50px', fontSize: '18px' },
    errorBanner: { backgroundColor: '#feb2b2', padding: '10px', borderRadius: '5px', marginBottom: '20px', textAlign: 'center' as const },
    mapSection: { borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
    listSection: { marginTop: '30px' },
    sectionTitle: { borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '15px' },
    grid: { display: 'flex', flexWrap: 'wrap' as const, gap: '15px' },
    card: { padding: '15px', borderRadius: '10px', border: '1px solid', minWidth: '200px', flex: '1' },
    cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
    cardTime: { fontSize: '0.8rem', color: '#718096' },
    greenDot: { height: '10px', width: '10px', backgroundColor: '#48bb78', borderRadius: '50%' },
    redDot: { height: '10px', width: '10px', backgroundColor: '#f56565', borderRadius: '50%' }
};

export default ClassStatusMonitor;