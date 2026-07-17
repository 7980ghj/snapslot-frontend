
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FiCamera, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  // Define nav links based on role
  const getNavLinks = () => {
    if (!user) {
      return [
        { path: "/login", label: "Login" },
        { path: "/register", label: "Register" },
      ];
    }

    if (user.role === "admin") {
      return [
        { path: "/dashboard", label: "Dashboard" },
        { path: "/manage-availability", label: "Manage Availability" },
        { path: "/admin/bookings", label: "Bookings" },
        { path: "/book-session", label: "Book Session" },
      ];
    }

    // User role
    return [
      { path: "/", label: "Home" },
      { path: "/book-session", label: "Book Session" },
      { path: "/my-bookings", label: "My Bookings" },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <nav className="bg-[#0A1D3A] shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={user ? (user.role === "admin" ? "/dashboard" : "/") : "/login"} className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center">
              <FiCamera className="text-[#D4AF37] text-lg" />
            </div>
            <span
              className="text-white text-lg font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              SnapSlot
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  isActive(link.path)
                    ? "bg-[#D4AF37]/20 text-[#D4AF37]"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side - User Info + Logout */}
          <div className="hidden md:flex items-center gap-3">
            {user && (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
                    <span className="text-[#D4AF37] text-xs font-bold">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-white text-xs font-medium leading-tight">{user.name}</p>
                    <p className="text-[#D4AF37] text-[10px] uppercase tracking-wider">
                      {user.role}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 bg-red-500/10 text-red-400 px-3 py-2 rounded-lg text-xs font-medium hover:bg-red-500/20 transition"
                >
                  <FiLogOut size={14} /> Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-white p-2"
          >
            {mobileMenu ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden pb-4 border-t border-white/10 mt-2 pt-3">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenu(false)}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive(link.path)
                      ? "bg-[#D4AF37]/20 text-[#D4AF37]"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {user && (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenu(false);
                  }}
                  className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

