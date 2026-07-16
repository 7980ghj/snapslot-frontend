
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { getAllAppointments } from "../services/api";
import {
  FiCalendar,
  FiCamera,
  FiSettings,
  FiList,
  FiUsers,
  FiCheckCircle,
  FiClock,
  FiEye,
} from "react-icons/fi";

const Dashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    today: 0,
    pending: 0,
    completed: 0,
    total: 0,
  });

  useEffect(() => {
    if (user?.role === "admin") {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const res = await getAllAppointments({});
      const data = res.data.data || [];
      setAppointments(data.slice(0, 5));

      const today = new Date().toISOString().split("T")[0];
      setStats({
        today: data.filter((a) => a.appointmentDate === today).length,
        pending: data.filter((a) => a.status === "Pending").length,
        completed: data.filter((a) => a.status === "Completed").length,
        total: data.length,
      });
    } catch (error) {
      console.error("Dashboard fetch error");
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Pending: "badge-pending",
      Confirmed: "badge-confirmed",
      Completed: "badge-completed",
      Cancelled: "badge-cancelled",
    };
    return styles[status] || "";
  };

  // Customer Dashboard
  if (user?.role !== "admin") {
    return (
      <div>
        <h1 className="text-2xl font-bold text-[#0A1D3A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-gray-500 mb-8">Manage your photography sessions</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/book-session" className="bg-white rounded-xl shadow-md p-6 card-hover border-l-4 border-[#D4AF37]">
            <FiCalendar className="text-[#D4AF37] text-3xl mb-3" />
            <h3 className="font-bold text-[#0A1D3A] text-lg">Book Photography Session</h3>
            <p className="text-gray-500 text-sm mt-1">Choose a package and book your shoot</p>
          </Link>
          <Link to="/my-bookings" className="bg-white rounded-xl shadow-md p-6 card-hover border-l-4 border-[#0A1D3A]">
            <FiCamera className="text-[#0A1D3A] text-3xl mb-3" />
            <h3 className="font-bold text-[#0A1D3A] text-lg">My Bookings</h3>
            <p className="text-gray-500 text-sm mt-1">View and manage your bookings</p>
          </Link>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0A1D3A]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">Welcome back, {user?.name}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0A1D3A] font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div className="text-sm">
            <p className="font-medium text-[#0A1D3A]">{user?.name}</p>
            <p className="text-gray-400 text-xs">Photographer</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-5 border-t-3 border-t-[#0A1D3A]">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <FiCalendar className="text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.today}</p>
          <p className="text-xs text-gray-500 mt-1">Today's Sessions</p>
          <Link to="/admin/bookings" className="text-xs text-[#D4AF37] font-medium mt-2 block hover:underline">
            View Details →
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border-t-3 border-t-[#F59E0B]">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
              <FiClock className="text-amber-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.pending}</p>
          <p className="text-xs text-gray-500 mt-1">Pending Bookings</p>
          <Link to="/admin/bookings" className="text-xs text-[#D4AF37] font-medium mt-2 block hover:underline">
            View Details →
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border-t-3 border-t-[#3B82F6]">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <FiCheckCircle className="text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.completed}</p>
          <p className="text-xs text-gray-500 mt-1">Completed Sessions</p>
          <Link to="/admin/bookings" className="text-xs text-[#D4AF37] font-medium mt-2 block hover:underline">
            View Details →
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5 border-t-3 border-t-[#22C55E]">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <FiUsers className="text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-[#0A1D3A]">{stats.total}</p>
          <p className="text-xs text-gray-500 mt-1">Total Bookings</p>
          <Link to="/admin/bookings" className="text-xs text-[#D4AF37] font-medium mt-2 block hover:underline">
            View Details →
          </Link>
        </div>
      </div>

      {/* Upcoming Sessions Table */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#0A1D3A]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Upcoming Sessions
          </h2>
          <Link to="/admin/bookings" className="text-sm text-[#D4AF37] font-medium hover:underline">
            View All →
          </Link>
        </div>

        {appointments.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No upcoming sessions</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Customer</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Package</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Date</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Time</th>
                  <th className="text-left py-3 px-2 text-gray-500 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr key={apt._id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-2 font-medium text-[#0A1D3A]">
                      {apt.userId?.name || "Unknown"}
                    </td>
                    <td className="py-3 px-2 text-gray-600">{apt.package || "Session"}</td>
                    <td className="py-3 px-2 text-gray-600">{apt.appointmentDate}</td>
                    <td className="py-3 px-2 text-gray-600">{apt.startTime}</td>
                    <td className="py-3 px-2">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getStatusBadge(apt.status)}`}>
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Link to="/admin/availability" className="bg-white rounded-xl shadow-sm p-4 card-hover flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0A1D3A] rounded-lg flex items-center justify-center">
            <FiSettings className="text-[#D4AF37]" />
          </div>
          <div>
            <p className="font-medium text-[#0A1D3A] text-sm">Manage Availability</p>
            <p className="text-xs text-gray-400">Set working hours</p>
          </div>
        </Link>
        <Link to="/admin/bookings" className="bg-white rounded-xl shadow-sm p-4 card-hover flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0A1D3A] rounded-lg flex items-center justify-center">
            <FiList className="text-[#D4AF37]" />
          </div>
          <div>
            <p className="font-medium text-[#0A1D3A] text-sm">All Bookings</p>
            <p className="text-xs text-gray-400">Manage sessions</p>
          </div>
        </Link>
        <Link to="/book-session" className="bg-white rounded-xl shadow-sm p-4 card-hover flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-lg flex items-center justify-center">
            <FiCalendar className="text-[#0A1D3A]" />
          </div>
          <div>
            <p className="font-medium text-[#0A1D3A] text-sm">Book Session</p>
            <p className="text-xs text-gray-400">Create new booking</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;

