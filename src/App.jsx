
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookSession from "./pages/BookSession";
import MyBookings from "./pages/MyBookings";
import Dashboard from "./pages/admin/Dashboard";
import ManageAvailability from "./pages/admin/ManageAvailability";
import ManageBookings from "./pages/admin/ManageBookings";
import { Toaster } from "react-hot-toast";

// Protected Route - Only logged in users
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, token } = useAuth();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="p-4">
          <Routes>
            {/* ══════ PUBLIC ROUTES (No Login Required) ══════ */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ══════ USER ROUTES (Login Required) ══════ */}
            <Route
              path="/book-session"
              element={
                <ProtectedRoute allowedRoles={["user"]}>
                  <BookSession />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute allowedRoles={["user"]}>
                  <MyBookings />
                </ProtectedRoute>
              }
            />

            {/* ══════ ADMIN ROUTES (Admin Login Required) ══════ */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-availability"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <ManageAvailability />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-bookings"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <ManageBookings />
                </ProtectedRoute>
              }
            />

            {/* ══════ CATCH ALL - Redirect to Home ══════ */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

