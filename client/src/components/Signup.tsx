import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerStudent } from '../services/studentService';
import { registerTeacher } from '../services/teacherService';

const Signup: React.FC = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState<'student' | 'teacher'>('student');
    const [formData, setFormData] = useState({ 
        fullName: '', 
        idNumber: '', 
        password: '', 
        className: '' 
    });
    const [error, setError] = useState<string>('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');

        try {
            let result;
            
            if (role === 'teacher') {
                result = await registerTeacher(formData);
            } else {
                result = await registerStudent(formData);
            }

            if (result.success) {
                alert('הרישום הצליח!');
                navigate('/login');
            } else { 
                setError(result.message || 'שגיאה ברישום'); 
            }
        } catch (err: any) { 
            const errorMessage = err.response?.data?.message || 'שגיאה בחיבור לשרת';
            setError(errorMessage); 
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h2 style={styles.title}>הרשמה למערכת</h2>
                
                {error && <div style={styles.errorText}>{error}</div>}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <select 
                        value={role} 
                        onChange={(e) => setRole(e.target.value as 'student' | 'teacher')} 
                        style={styles.input}
                    >
                        <option value="student">תלמידה</option>
                        <option value="teacher">מורה</option>
                    </select>
                    
                    <input name="fullName" placeholder="שם מלא" required 
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
                        style={styles.input} 
                    />
                    <input name="idNumber" placeholder="תעודת זהות" required 
                        onChange={(e) => setFormData({...formData, idNumber: e.target.value})} 
                        style={styles.input} 
                    />
                    <input name="password" type="password" placeholder="סיסמה" required 
                        onChange={(e) => setFormData({...formData, password: e.target.value})} 
                        style={styles.input} 
                    />
                    <input name="className" placeholder="כיתה (למשל: א'1)" required 
                        onChange={(e) => setFormData({...formData, className: e.target.value})} 
                        style={styles.input} 
                    />
                    
                    <button type="submit" style={styles.button}>סיום הרשמה</button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '15px' }}>
                    <span style={{ cursor: 'pointer', color: '#2b6cb0' }} onClick={() => navigate('/login')}>
                        חזרה להתחברות
                    </span>
                </p>
            </div>
        </div>
    );
};

const styles = {
    page: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f4f7f6', direction: 'rtl' as const },
    card: { backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
    title: { textAlign: 'center' as const, color: '#1a365d', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column' as const, gap: '12px' },
    input: { padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e0', fontSize: '16px' },
    button: { padding: '12px', backgroundColor: '#2b6cb0', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' as const, cursor: 'pointer' },
    errorText: { color: '#e53e3e', backgroundColor: '#fff5f5', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' as const, border: '1px solid #feb2b2' }
};

export default Signup;