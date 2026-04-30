import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import ClassStatusMonitor from './components/ClassStatusMonitor';
import MyStatus from './components/MyStatus'; // 1. ודאי שייבאת את הקומפוננטה

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* ברירת מחדל: דף הבית עובר ללוגין */}
          <Route path="/" element={<Navigate to="/login" />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* נתיב המורה */}
          <Route path="/monitor" element={<ClassStatusMonitor />} />
          
          {/* 2. הוספת הנתיב החסר עבור התלמידה */}
          <Route path="/my-status" element={<MyStatus />} />
          
          {/* טיפול בדף שלא נמצא - מחזיר ללוגין */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;