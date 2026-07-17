
import { useState, useEffect } from "react";
import { getAllAppointments, updateAppointmentStatus, cancelAppointment } from "../../services/api";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiSearch,
  FiFilter,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
  FiImage,
  FiCamera,
  FiPhone,
  FiMail,
  FiMapPin,
  FiX,
  FiCheck,
  FiAward,
  FiEye,
} from "react-icons/fi";

const ManageBookings = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [actionLoading, setActionLoading] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await getAllAppointments();
      setAppointments(res.data.data || []);
    } catch (error) {
      console.log("Loading appointments...");
    } finally {
      setLoading(false);
    }
  };

  // Handle Status Change
  const handleStatusChange = async (id, newStatus) => {
    setActionLoading(id + newStatus);
    try {
      await updateAppointmentStatus(id, newStatus);
      toast.success(`Appointment ${newStatus.toLowerCase()} successfully!`);
      fetchAppointments();
      setSelectedBooking(null);
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to ${newStatus.toLowerCase()} appointment`);
    } finally {
      setActionLoading("");
    }
  };

  // Handle Cancel
  const handleCancel = async (id) => {
    setActionLoading(id + "cancel");
    try {
      await cancelAppointment(id);
      toast.success("Appointment cancelled successfully!");
      fetchAppointments();
      setSelectedBooking(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel appointment");
    } finally {
      setActionLoading("");
    }
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Stats
  const stats = {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "Pending").length,
    confirmed: appointments.filter((a) => a.status === "Confirmed").length,
    completed: appointments.filter((a) => a.status === "Completed").length,
    cancelled: appointments.filter((a) => a.status === "Cancelled").length,
  };

  // Filter appointments
  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.package?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || apt.status === statusFilter;
    const matchesDate = !dateFilter || apt.appointmentDate?.startsWith(dateFilter);
    return matchesSearch && matchesStatus && matchesDate;
  });

  // Status Badge
  const StatusBadge = ({ status }) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
      Confirmed: "bg-green-100 text-green-700 border-green-200",
      Completed: "bg-blue-100 text-blue-700 border-blue-200",
      Cancelled: "bg-red-100 text-red-700 border-red-200",
    };
    const icons = {
      Pending: <FiAlertCircle size={12} />,
      Confirmed: <FiCheckCircle size={12} />,
      Completed: <FiAward size={12} />,
      Cancelled: <FiXCircle size={12} />,
    };
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
        {icons[status]} {status}
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-[#0A1D3A] to-[#132d52] rounded-2xl overflow-hidden mb-6">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#D4AF37] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#D4AF37] rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>
        <div className="relative px-8 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              📋 Manage Bookings
            </h1>
            <p className="text-gray-300 text-sm mt-1">View, confirm, complete or cancel photography sessions</p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="bg-[#D4AF37]/20 px-4 py-2 rounded-lg">
              <span className="text-[#D4AF37] text-sm font-semibold">{stats.total} Total</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
          <p className="text-2xl font-bold text-[#0A1D3A]">{stats.total}</p>
          <p className="text-xs text-gray-500">Total</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-4 shadow-sm border border-yellow-100 text-center">
          <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
          <p className="text-xs text-yellow-600">Pending</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 shadow-sm border border-green-100 text-center">
          <p className="text-2xl font-bold text-green-700">{stats.confirmed}</p>
          <p className="text-xs text-green-600">Confirmed</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 shadow-sm border border-blue-100 text-center">
          <p className="text-2xl font-bold text-blue-700">{stats.completed}</p>
          <p className="text-xs text-blue-600">Completed</p>
        </div>
        <div className="bg-red-50 rounded-xl p-4 shadow-sm border border-red-100 text-center">
          <p className="text-2xl font-bold text-red-700">{stats.cancelled}</p>
          <p className="text-xs text-red-600">Cancelled</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email or package..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-8 py-2.5 text-sm outline-none focus:border-[#D4AF37] appearance-none cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="relative">
            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-[#D4AF37] mx-auto mb-4"></div>
            <p className="text-gray-500">Loading bookings...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="p-12 text-center">
            <FiCamera className="text-gray-300 text-5xl mx-auto mb-4" />
            <p className="text-gray-500 font-medium text-lg">No bookings found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filteredAppointments.map((apt) => (
              <div
                key={apt._id}
                className="px-6 py-4 hover:bg-[#D4AF37]/5 transition flex flex-col md:flex-row md:items-center gap-4"
              >
                {/* Date Circle */}
                <div className="w-14 h-14 bg-[#0A1D3A]/5 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-[10px] text-gray-500 uppercase">
                    {new Date(apt.appointmentDate).toLocaleDateString("en-US", { month: "short" })}
                  </span>
                  <span className="text-xl font-bold text-[#0A1D3A] leading-none">
                    {new Date(apt.appointmentDate).getDate()}
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-[#0A1D3A] text-sm truncate">
                      {apt.package || "Photography Session"}
                    </p>
                    <StatusBadge status={apt.status} />
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <FiUser size={11} /> {apt.userId?.name || "Customer"}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <FiClock size={11} /> {apt.startTime} - {apt.endTime}
                    </span>
                    {apt.userId?.email && (
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <FiMail size={11} /> {apt.userId.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* View Details */}
                  <button
                    onClick={() => setSelectedBooking(apt)}
                    className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition"
                    title="View Details"
                  >
                    <FiEye size={16} />
                  </button>

                  {/* Confirm Button - Only for Pending */}
                  {apt.status === "Pending" && (
                    <button
                      onClick={() => handleStatusChange(apt._id, "Confirmed")}
                      disabled={actionLoading === apt._id + "Confirmed"}
                      className="flex items-center gap-1 px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition text-xs font-semibold disabled:opacity-50"
                      title="Confirm"
                    >
                      {actionLoading === apt._id + "Confirmed" ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-t-2 border-green-700"></div>
                      ) : (
                        <FiCheck size={14} />
                      )}
                      Confirm
                    </button>
                  )}

                  {/* Complete Button - Only for Confirmed */}
                  {apt.status === "Confirmed" && (
                    <button
                      onClick={() => handleStatusChange(apt._id, "Completed")}
                      disabled={actionLoading === apt._id + "Completed"}
                      className="flex items-center gap-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition text-xs font-semibold disabled:opacity-50"
                      title="Mark Complete"
                    >
                      {actionLoading === apt._id + "Completed" ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-t-2 border-blue-700"></div>
                      ) : (
                        <FiAward size={14} />
                      )}
                      Complete
                    </button>
                  )}

                  {/* Cancel Button - For Pending & Confirmed */}
                  {(apt.status === "Pending" || apt.status === "Confirmed") && (
                    <button
                      onClick={() => handleCancel(apt._id)}
                      disabled={actionLoading === apt._id + "cancel"}
                      className="flex items-center gap-1 px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition text-xs font-semibold disabled:opacity-50"
                      title="Cancel"
                    >
                      {actionLoading === apt._id + "cancel" ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-t-2 border-red-700"></div>
                      ) : (
                        <FiX size={14} />
                      )}
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#0A1D3A] to-[#132d52] px-6 py-5 flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Booking Details
                </h3>
                <p className="text-gray-300 text-xs mt-0.5">Session Information</p>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white/20 transition"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Package & Status */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center">
                    <FiCamera className="text-[#D4AF37] text-xl" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0A1D3A]">{selectedBooking.package}</p>
                    <p className="text-xs text-gray-500">Photography Session</p>
                  </div>
                </div>
                <StatusBadge status={selectedBooking.status} />
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Customer</p>
                  <p className="text-sm font-semibold text-[#0A1D3A] flex items-center gap-1.5">
                    <FiUser size={12} className="text-[#D4AF37]" />
                    {selectedBooking.userId?.name || "N/A"}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-sm font-semibold text-[#0A1D3A] flex items-center gap-1.5 truncate">
                    <FiMail size={12} className="text-[#D4AF37]" />
                    {selectedBooking.userId?.email || "N/A"}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Date</p>
                  <p className="text-sm font-semibold text-[#0A1D3A] flex items-center gap-1.5">
                    <FiCalendar size={12} className="text-[#D4AF37]" />
                    {formatDate(selectedBooking.appointmentDate)}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Time</p>
                  <p className="text-sm font-semibold text-[#0A1D3A] flex items-center gap-1.5">
                    <FiClock size={12} className="text-[#D4AF37]" />
                    {selectedBooking.startTime} - {selectedBooking.endTime}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm font-semibold text-[#0A1D3A] flex items-center gap-1.5">
                    <FiPhone size={12} className="text-[#D4AF37]" />
                    {selectedBooking.userId?.phone || "N/A"}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Booked On</p>
                  <p className="text-sm font-semibold text-[#0A1D3A] flex items-center gap-1.5">
                    <FiCalendar size={12} className="text-[#D4AF37]" />
                    {formatDate(selectedBooking.createdAt)}
                  </p>
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {selectedBooking.status === "Pending" && (
                  <button
                    onClick={() => handleStatusChange(selectedBooking._id, "Confirmed")}
                    disabled={actionLoading === selectedBooking._id + "Confirmed"}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-green-700 transition disabled:opacity-50"
                  >
                    <FiCheck size={16} /> Confirm Booking
                  </button>
                )}

                {selectedBooking.status === "Confirmed" && (
                  <button
                    onClick={() => handleStatusChange(selectedBooking._id, "Completed")}
                    disabled={actionLoading === selectedBooking._id + "Completed"}
                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition disabled:opacity-50"
                  >
                    <FiAward size={16} /> Mark as Completed
                  </button>
                )}

                {(selectedBooking.status === "Pending" || selectedBooking.status === "Confirmed") && (
                  <button
                    onClick={() => handleCancel(selectedBooking._id)}
                    disabled={actionLoading === selectedBooking._id + "cancel"}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-3 rounded-xl font-semibold text-sm hover:bg-red-700 transition disabled:opacity-50"
                  >
                    <FiX size={16} /> Cancel Booking
                  </button>
                )}

                {(selectedBooking.status === "Completed" || selectedBooking.status === "Cancelled") && (
                  <div className="flex-1 text-center py-3 bg-gray-100 rounded-xl">
                    <p className="text-sm text-gray-500 font-medium">
                      {selectedBooking.status === "Completed" ? "✅ Session Completed" : "❌ Booking Cancelled"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBookings;

