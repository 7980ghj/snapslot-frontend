
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import {
  FiCalendar,
  FiClock,
  FiCamera,
  FiCheckCircle,
  FiAlertCircle,
  FiXCircle,
  FiArrowRight,
  FiUser,
  FiImage,
  FiSettings,
  FiList,
  FiTrendingUp,
  FiAward,
} from "react-icons/fi";

const Dashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments");
      setAppointments(res.data.data || []);
    } catch (error) {
      console.log("Loading...");
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    today: appointments.filter(
      (a) =>
        new Date(a.appointmentDate).toDateString() === new Date().toDateString() &&
        (a.status === "Confirmed" || a.status === "Pending")
    ).length,
    pending: appointments.filter((a) => a.status === "Pending").length,
    completed: appointments.filter((a) => a.status === "Completed").length,
    total: appointments.length,
  };

  const upcoming = appointments
    .filter((a) => a.status === "Pending" || a.status === "Confirmed")
    .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate))
    .slice(0, 5);

  const StatusBadge = ({ status }) => {
    const styles = {
      Pending: "bg-amber-50 text-amber-700 border border-amber-200",
      Confirmed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      Completed: "bg-sky-50 text-sky-700 border border-sky-200",
      Cancelled: "bg-rose-50 text-rose-700 border border-rose-200",
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* ═══════════════════════════════════════════════
          HERO WELCOME SECTION
      ═══════════════════════════════════════════════ */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1200"
            alt="Photography Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D3A]/95 via-[#0A1D3A]/80 to-[#0A1D3A]/60"></div>
        </div>

        {/* Content */}
        <div className="relative px-8 py-10 md:py-12 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
              <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em]">
                Admin Dashboard
              </span>
            </div>
            <h1
              className="text-3xl md:text-4xl font-bold text-white mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Welcome back, {user?.name?.split(" ")[0] || "Admin"} ✨
            </h1>
            <p className="text-gray-300 text-sm md:text-base max-w-md">
              Manage your photography sessions, track bookings, and grow your business.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <Link
                to="/manage-availability"
                className="flex items-center gap-2 bg-[#D4AF37] text-[#0A1D3A] px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-[#c4a030] transition shadow-lg shadow-[#D4AF37]/20"
              >
                <FiSettings size={14} /> Manage Slots
              </Link>
              <Link
                to="/admin/bookings"
                className="flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/20 transition backdrop-blur-sm border border-white/20"
              >
                <FiList size={14} /> All Bookings
              </Link>
            </div>
          </div>

          {/* Right Side Decorative */}
          <div className="hidden lg:flex flex-col items-center gap-3">
            <div className="w-20 h-20 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-[#D4AF37]/20">
              <FiCamera className="text-[#D4AF37] text-3xl" />
            </div>
            <span className="text-white/60 text-xs font-medium">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
            </span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          STATS CARDS
      ═══════════════════════════════════════════════ */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {/* Today's Sessions */}
        <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-[#0A1D3A] to-[#1a3a5c] rounded-xl flex items-center justify-center shadow-md">
              <FiCalendar className="text-white text-lg" />
            </div>
            <div className="flex items-center gap-1 text-emerald-500">
              <FiTrendingUp size={12} />
              <span className="text-[10px] font-bold">Today</span>
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.today}</p>
          <p className="text-xs text-gray-400 mt-1 font-medium">Today's Sessions</p>
          <Link to="/admin/bookings" className="flex items-center gap-1 text-[10px] text-[#D4AF37] font-semibold mt-3 hover:underline">
            View Details <FiArrowRight size={10} />
          </Link>
        </div>

        {/* Pending Bookings */}
        <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-amber-200 transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-md">
              <FiAlertCircle className="text-white text-lg" />
            </div>
            {stats.pending > 0 && (
              <div className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse"></div>
            )}
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.pending}</p>
          <p className="text-xs text-gray-400 mt-1 font-medium">Pending Bookings</p>
          <Link to="/admin/bookings" className="flex items-center gap-1 text-[10px] text-[#D4AF37] font-semibold mt-3 hover:underline">
            View Details <FiArrowRight size={10} />
          </Link>
        </div>

        {/* Completed Sessions */}
        <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-sky-200 transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl flex items-center justify-center shadow-md">
              <FiCheckCircle className="text-white text-lg" />
            </div>
            <div className="flex items-center gap-1 text-sky-500">
              <FiAward size={12} />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.completed}</p>
          <p className="text-xs text-gray-400 mt-1 font-medium">Completed Sessions</p>
          <Link to="/admin/bookings" className="flex items-center gap-1 text-[10px] text-[#D4AF37] font-semibold mt-3 hover:underline">
            View Details <FiArrowRight size={10} />
          </Link>
        </div>

        {/* Total Bookings */}
        <div className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 bg-gradient-to-br from-[#D4AF37] to-[#B8960C] rounded-xl flex items-center justify-center shadow-md">
              <FiImage className="text-white text-lg" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.total}</p>
          <p className="text-xs text-gray-400 mt-1 font-medium">Total Bookings</p>
          <Link to="/admin/bookings" className="flex items-center gap-1 text-[10px] text-[#D4AF37] font-semibold mt-3 hover:underline">
            View Details <FiArrowRight size={10} />
          </Link>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          UPCOMING SESSIONS TABLE
      ═══════════════════════════════════════════════ */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Table Header */}
        <div className="px-6 py-5 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#0A1D3A]/5 rounded-lg flex items-center justify-center">
              <FiClock className="text-[#0A1D3A]" />
            </div>
            <div>
              <h3
                className="text-lg font-bold text-[#0A1D3A]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Upcoming Sessions
              </h3>
              <p className="text-xs text-gray-400">Your next photography appointments</p>
            </div>
          </div>
          <Link
            to="/admin/bookings"
            className="flex items-center gap-1.5 text-sm text-[#D4AF37] font-semibold hover:underline"
          >
            View All <FiArrowRight size={14} />
          </Link>
        </div>

        {/* Table Content */}
        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#D4AF37] mx-auto mb-4"></div>
            <p className="text-gray-400 text-sm">Loading sessions...</p>
          </div>
        ) : upcoming.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FiCamera className="text-gray-300 text-2xl" />
            </div>
            <p className="text-gray-500 font-semibold">No upcoming sessions</p>
            <p className="text-gray-400 text-sm mt-1">All caught up! New bookings will appear here.</p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/80">
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Customer</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Package</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Time</th>
                    <th className="text-left px-6 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {upcoming.map((apt) => (
                    <tr key={apt._id} className="hover:bg-[#D4AF37]/5 transition group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-gradient-to-br from-[#0A1D3A] to-[#1a3a5c] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xs font-bold">
                              {apt.userId?.name?.charAt(0)?.toUpperCase() || "?"}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#0A1D3A]">
                              {apt.userId?.name || "Customer"}
                            </p>
                            <p className="text-[11px] text-gray-400">{apt.userId?.email || ""}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <FiCamera size={12} className="text-[#D4AF37]" />
                          <span className="text-sm text-gray-700 font-medium">{apt.package || "Session"}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">
                          {new Date(apt.appointmentDate).toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600 flex items-center gap-1.5">
                          <FiClock size={12} className="text-gray-400" />
                          {apt.startTime}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={apt.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-gray-50">
              {upcoming.map((apt) => (
                <div key={apt._id} className="px-5 py-4 hover:bg-[#D4AF37]/5 transition">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 bg-gradient-to-br from-[#0A1D3A] to-[#1a3a5c] rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {apt.userId?.name?.charAt(0)?.toUpperCase() || "?"}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#0A1D3A]">{apt.userId?.name || "Customer"}</p>
                        <p className="text-[11px] text-gray-400">{apt.package}</p>
                      </div>
                    </div>
                    <StatusBadge status={apt.status} />
                  </div>
                  <div className="flex items-center gap-4 ml-11">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <FiCalendar size={10} />
                      {new Date(apt.appointmentDate).toLocaleDateString("en-US", { day: "numeric", month: "short" })}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <FiClock size={10} /> {apt.startTime}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Footer */}
        {upcoming.length > 0 && (
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              Showing {upcoming.length} of {appointments.filter((a) => a.status === "Pending" || a.status === "Confirmed").length} upcoming
            </p>
            <Link
              to="/admin/bookings"
              className="flex items-center gap-1.5 text-xs bg-[#0A1D3A] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#132d52] transition"
            >
              Manage All <FiArrowRight size={12} />
            </Link>
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════════════
          QUICK ACTIONS FOOTER
      ═══════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <Link
          to="/manage-availability"
          className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FiClock className="text-[#D4AF37] text-xl" />
            </div>
            <h4 className="font-bold text-[#0A1D3A] text-sm mb-1">Manage Availability</h4>
            <p className="text-xs text-gray-400">Set your working hours & time slots</p>
          </div>
          <FiArrowRight className="absolute bottom-6 right-6 text-gray-200 group-hover:text-[#D4AF37] transition" />
        </Link>

        <Link
          to="/admin/bookings"
          className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-emerald-200 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FiList className="text-emerald-600 text-xl" />
            </div>
            <h4 className="font-bold text-[#0A1D3A] text-sm mb-1">All Bookings</h4>
            <p className="text-xs text-gray-400">View & manage all customer sessions</p>
          </div>
          <FiArrowRight className="absolute bottom-6 right-6 text-gray-200 group-hover:text-emerald-500 transition" />
        </Link>

        <Link
          to="/book-session"
          className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-sky-200 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-sky-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-100 to-sky-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FiCamera className="text-sky-600 text-xl" />
            </div>
            <h4 className="font-bold text-[#0A1D3A] text-sm mb-1">Book Session</h4>
            <p className="text-xs text-gray-400">Book a session for a client</p>
          </div>
          <FiArrowRight className="absolute bottom-6 right-6 text-gray-200 group-hover:text-sky-500 transition" />
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;

