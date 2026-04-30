import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginStudent } from '../services/studentService';
import { loginTeacher } from '../services/teacherService';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState<'student' | 'teacher'>('student');
    const [idNumber, setIdNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        const loginData = { idNumber, password };

        try {
            console.log("מנסה להתחבר עם:", role, loginData); 
            
            let result;
            if (role === 'teacher') {
                result = await loginTeacher(loginData);
            } else {
                result = await loginStudent(loginData);
            }

            console.log("תשובה מהשרת:", result); 

            if (result && result.success) {
                localStorage.setItem('user', JSON.stringify(result.data));
                navigate(role === 'teacher' ? '/monitor' : '/my-status');
            } else {
                setError(result?.message || 'פרטי התחברות שגויים');
            }
        } catch (err: any) {
            console.error("שגיאה בתהליך ההתחברות:", err);
            const errorMessage = err.response?.data?.message || 'שגיאה בתקשורת עם השרת';
            setError(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h2 style={styles.title}>כניסה למערכת</h2>
                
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
                    
                    <input 
                        type="text"
                        placeholder="תעודת זהות" 
                        required 
                        value={idNumber}
                        onChange={(e) => setIdNumber(e.target.value)} 
                        style={styles.input} 
                    />
                    
                    <input 
                        type="password" 
                        placeholder="סיסמה" 
                        required 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                        style={styles.input} 
                    />
                    
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        style={{
                            ...styles.button,
                            backgroundColor: isSubmitting ? '#a0aec0' : '#2b6cb0'
                        }}
                    >
                        {isSubmitting ? 'מתחבר...' : 'התחברות'}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '15px' }}>
                    <span 
                        style={{ cursor: 'pointer', color: '#2b6cb0' }} 
                        onClick={() => navigate('/signup')}
                    >מעבר להרשמה</span>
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
    button: { padding: '12px', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold' as const, cursor: 'pointer' },
    errorText: { color: '#e53e3e', backgroundColor: '#fff5f5', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' as const, border: '1px solid #feb2b2' }
};

export default Login;