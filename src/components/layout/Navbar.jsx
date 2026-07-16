
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FiLogOut,
  FiCalendar,
  FiCamera,
  FiMenu,
  FiX,
  FiUser,
} from "react-icons/fi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#0A1D3A] text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <FiCamera className="text-[#D4AF37] text-2xl" />
            <span className="text-xl font-bold tracking-tight">
              Snap<span className="text-[#D4AF37]">Slot</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                <Link to="/" className={`text-sm font-medium transition ${isActive("/") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                  Home
                </Link>
                <a href="#packages" className="text-sm font-medium text-gray-300 hover:text-white transition">
                  Services
                </a>
                <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition">
                  Gallery
                </a>
                <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition">
                  About Us
                </a>
                <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition">
                  Reviews
                </a>
                <a href="#" className="text-sm font-medium text-gray-300 hover:text-white transition">
                  Contact
                </a>
                <Link
                  to="/login"
                  className="border border-[#D4AF37] text-[#D4AF37] px-5 py-2 rounded text-sm font-semibold hover:bg-[#D4AF37] hover:text-[#0A1D3A] transition"
                >
                  Login
                </Link>
              </>
            ) : (
              <>
                <Link to="/" className={`text-sm font-medium transition ${isActive("/") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                  Home
                </Link>
                <Link to="/book-session" className={`text-sm font-medium transition ${isActive("/book-session") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                  Book Session
                </Link>
                <Link to="/my-bookings" className={`text-sm font-medium transition ${isActive("/my-bookings") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                  My Bookings
                </Link>
                {user.role === "admin" && (
                  <>
                    <Link to="/dashboard" className={`text-sm font-medium transition ${isActive("/dashboard") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                      Dashboard
                    </Link>
                    <Link to="/admin/availability" className={`text-sm font-medium transition ${isActive("/admin/availability") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                      Availability
                    </Link>
                    <Link to="/admin/bookings" className={`text-sm font-medium transition ${isActive("/admin/bookings") ? "text-[#D4AF37]" : "text-gray-300 hover:text-white"}`}>
                      Bookings
                    </Link>
                  </>
                )}

                {/* User Info */}
                <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-600">
                  <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center">
                    <FiUser className="text-[#0A1D3A] text-sm" />
                  </div>
                  <span className="text-xs text-gray-300">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-red-400 transition"
                    title="Logout"
                  >
                    <FiLogOut size={16} />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700 mt-2 pt-4">
            {!user ? (
              <div className="space-y-3">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">Home</Link>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block text-[#D4AF37] font-semibold">Login</Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block btn-gold text-center rounded">Register</Link>
              </div>
            ) : (
              <div className="space-y-3">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">Home</Link>
                <Link to="/book-session" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">Book Session</Link>
                <Link to="/my-bookings" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">My Bookings</Link>
                {user.role === "admin" && (
                  <>
                    <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">Dashboard</Link>
                    <Link to="/admin/availability" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">Availability</Link>
                    <Link to="/admin/bookings" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-[#D4AF37]">Bookings</Link>
                    // Inside your Navbar.jsx, in the admin navigation section:
                    <Link to="/manage-availability" className="flex items-center gap-2 text-sm hover:text-[#D4AF37] transition"><FiClock /> Manage Availability</Link>

                  </>
                )}
                <button onClick={handleLogout} className="block text-red-400 hover:text-red-300">Logout</button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

