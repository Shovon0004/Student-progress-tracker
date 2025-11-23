import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import Library from './pages/Library';
import TeacherDashboard from './pages/TeacherDashboard';
import ParentDashboard from './pages/ParentDashboard';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';

// ... (imports)

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Home />; // Show Home page if not logged in

  switch (user.role) {
    case 'STUDENT': return <Navigate to="/student-dashboard" replace />;
    case 'TEACHER': return <Navigate to="/teacher-dashboard" replace />;
    case 'PARENT': return <Navigate to="/parent-dashboard" replace />;
    default: return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<HomeRedirect />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['STUDENT']} />}>
              <Route path="/student-dashboard" element={<StudentDashboard />} />
              <Route path="/library" element={<Library />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['TEACHER']} />}>
              <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['PARENT']} />}>
              <Route path="/parent-dashboard" element={<ParentDashboard />} />
            </Route>
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
