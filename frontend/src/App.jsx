import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import { PublicRoute, UserRoute, AdminRoute } from './components/ProtectedRoute';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// User pages
import UserDashboard from './pages/user/UserDashboard';
import FitnessForm from './pages/user/FitnessForm';
import DietRecommendations from './pages/user/DietRecommendations';
import MealLogger from './pages/user/MealLogger';
import ExerciseLogger from './pages/user/ExerciseLogger';
import FitnessReport from './pages/user/FitnessReport';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminRegister from './pages/admin/AdminRegister';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/Users';
import AdminMeals from './pages/admin/Meals';
import AdminExercises from './pages/admin/Exercises';
import AdminPlans from './pages/admin/Plans';

// Wrapper component to conditionally apply layout
const AppLayout = ({ children }) => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  if (isLandingPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/admin/register" element={<PublicRoute><AdminRegister /></PublicRoute>} />

            {/* User Routes */}
            <Route path="/user/dashboard" element={<UserRoute><UserDashboard /></UserRoute>} />
            <Route path="/user/fitness-form" element={<UserRoute><FitnessForm /></UserRoute>} />
            <Route path="/user/diet" element={<UserRoute><DietRecommendations /></UserRoute>} />
            <Route path="/user/meals" element={<UserRoute><MealLogger /></UserRoute>} />
            <Route path="/user/exercises" element={<UserRoute><ExerciseLogger /></UserRoute>} />
            <Route path="/user/report" element={<UserRoute><FitnessReport /></UserRoute>} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
            <Route path="/admin/meals" element={<AdminRoute><AdminMeals /></AdminRoute>} />
            <Route path="/admin/exercises" element={<AdminRoute><AdminExercises /></AdminRoute>} />
            <Route path="/admin/plans" element={<AdminRoute><AdminPlans /></AdminRoute>} />
          </Routes>
        </AppLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;

