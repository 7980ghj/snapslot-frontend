
import { useState, useEffect } from "react";
import { getAllAppointments, updateAppointmentStatus } from "../../services/api";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiFilter,
  FiSearch,
  FiCheck,
  FiX,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
  FiRefreshCw,
} from "react-icons/fi";

const ManageBookings = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  // Filter states
  const [searchUser, setSearchUser] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await getAllAppointments();
      setAppointments(res.data.data || []);
      setFilteredAppointments(res.data.data || []);
    } catch (error) {
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Apply filters whenever filter values change
  useEffect(() => {
    let filtered = [...appointments];

    // Filter by user name search
    if (searchUser.trim()) {
      filtered = filtered.filter((apt) =>
        apt.userId?.name?.toLowerCase().includes(searchUser.toLowerCase()) ||
        apt.userId?.email?.toLowerCase().includes(searchUser.toLowerCase())
      );
    }

    // Filter by date
    if (filterDate) {
      filtered = filtered.filter((apt) => {
        const aptDate = new Date(apt.appointmentDate).toISOString().split("T")[0];
        return aptDate === filterDate;
      });
    }

    // Filter by status
    if (filterStatus) {
      filtered = filtered.filter((apt) => apt.status === filterStatus);
    }

    setFilteredAppointments(filtered);
  }, [searchUser, filterDate, filterStatus, appointments]);

  // Clear all filters
  const clearFilters = () => {
    setSearchUser("");
    setFilterDate("");
    setFilterStatus("");
  };

  // Update appointment status
  const handleStatusUpdate = async (id, newStatus) => {
    if (!window.confirm(`Are you sure you want to mark this appointment as "${newStatus}"?`)) return;

    setUpdating(id);
    try {
      await updateAppointmentStatus(id, newStatus);
      toast.success(`Appointment ${newStatus.toLowerCase()} successfully!`);
      fetchAppointments();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setUpdating(null);
    }
  };

  // Status badge component
  const StatusBadge = ({ status }) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Confirmed: "bg-green-100 text-green-700",
      Completed: "bg-blue-100 text-blue-700",
      Cancelled: "bg-red-100 text-red-700",
    };

    const icons = {
      Pending: <FiAlertCircle size={12} />,
      Confirmed: <FiCheckCircle size={12} />,
      Completed: <FiCheck size={12} />,
      Cancelled: <FiXCircle size={12} />,
    };

    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
        {icons[status]} {status}
      </span>
    );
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

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0A1D3A]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Manage Bookings
        </h1>
        <p className="text-sm text-gray-500 mt-1">View and manage all customer bookings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-[#0A1D3A]">{stats.total}</p>
          <p className="text-xs text-gray-500 mt-1">Total</p>
        </div>
        <div className="bg-yellow-50 rounded-xl shadow-sm border border-yellow-100 p-4 text-center">
          <p className="text-2xl font-bold text-yellow-700">{stats.pending}</p>
          <p className="text-xs text-yellow-600 mt-1">Pending</p>
        </div>
        <div className="bg-green-50 rounded-xl shadow-sm border border-green-100 p-4 text-center">
          <p className="text-2xl font-bold text-green-700">{stats.confirmed}</p>
          <p className="text-xs text-green-600 mt-1">Confirmed</p>
        </div>
        <div className="bg-blue-50 rounded-xl shadow-sm border border-blue-100 p-4 text-center">
          <p className="text-2xl font-bold text-blue-700">{stats.completed}</p>
          <p className="text-xs text-blue-600 mt-1">Completed</p>
        </div>
        <div className="bg-red-50 rounded-xl shadow-sm border border-red-100 p-4 text-center">
          <p className="text-2xl font-bold text-red-700">{stats.cancelled}</p>
          <p className="text-xs text-red-600 mt-1">Cancelled</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <FiFilter className="text-[#D4AF37]" />
          <h3 className="text-sm font-semibold text-[#0A1D3A]">Filters</h3>
          {(searchUser || filterDate || filterStatus) && (
            <button
              onClick={clearFilters}
              className="ml-auto text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition"
            >
              <FiRefreshCw size={12} /> Clear All
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Search by User */}
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input
              type="text"
              value={searchUser}
              onChange={(e) => setSearchUser(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Filter by Date */}
          <div className="relative">
            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Filter by Status */}
          <div className="relative">
            <FiAlertCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition appearance-none"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {(searchUser || filterDate || filterStatus) && (
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
            <span className="text-xs text-gray-500">Active:</span>
            {searchUser && (
              <span className="inline-flex items-center gap-1 bg-[#0A1D3A]/10 text-[#0A1D3A] px-2 py-0.5 rounded-full text-xs">
                <FiUser size={10} /> "{searchUser}"
                <button onClick={() => setSearchUser("")} className="hover:text-red-500"><FiX size={10} /></button>
              </span>
            )}
            {filterDate && (
              <span className="inline-flex items-center gap-1 bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 rounded-full text-xs">
                <FiCalendar size={10} /> {filterDate}
                <button onClick={() => setFilterDate("")} className="hover:text-red-500"><FiX size={10} /></button>
              </span>
            )}
            {filterStatus && (
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs">
                <FiCheckCircle size={10} /> {filterStatus}
                <button onClick={() => setFilterStatus("")} className="hover:text-red-500"><FiX size={10} /></button>
              </span>
            )}
            <span className="ml-auto text-xs text-gray-400">
              Showing {filteredAppointments.length} of {appointments.length}
            </span>
          </div>
        )}
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-[#0A1D3A] text-white px-6 py-4 flex items-center justify-between">
          <h3 className="font-semibold flex items-center gap-2">
            <FiCalendar /> All Bookings
          </h3>
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
            {filteredAppointments.length} bookings
          </span>
        </div>

        {loading ? (
          <div className="p-10 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#D4AF37] mx-auto mb-3"></div>
            <p className="text-gray-500 text-sm">Loading bookings...</p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="p-10 text-center">
            <FiCalendar className="text-gray-300 text-4xl mx-auto mb-3" />
            <p className="text-gray-500 font-medium">
              {appointments.length === 0 ? "No bookings yet" : "No bookings match your filters"}
            </p>
            {appointments.length > 0 && (
              <button
                onClick={clearFilters}
                className="mt-2 text-sm text-[#D4AF37] hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Package</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Time</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredAppointments.map((apt) => (
                  <tr key={apt._id} className="hover:bg-[#D4AF37]/5 transition">
                    {/* Customer */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#0A1D3A]/10 rounded-full flex items-center justify-center">
                          <FiUser className="text-[#0A1D3A]" size={14} />
                        </div>
                        <div>
                          <p className="font-semibold text-[#0A1D3A] text-sm">
                            {apt.userId?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-gray-400">{apt.userId?.email || ""}</p>
                        </div>
                      </div>
                    </td>

                    {/* Package */}
                    <td className="px-5 py-4">
                      <span className="text-sm font-medium text-[#0A1D3A]">
                        {apt.package || "N/A"}
                      </span>
                    </td>

                    {/* Date & Time */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FiCalendar className="text-[#D4AF37]" size={12} />
                        <span className="text-sm text-gray-700">{formatDate(apt.appointmentDate)}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <FiClock className="text-[#D4AF37]" size={12} />
                        <span className="text-xs text-gray-500">
                          {apt.startTime} - {apt.endTime}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <StatusBadge status={apt.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Confirm Button - only for Pending */}
                        {apt.status === "Pending" && (
                          <button
                            onClick={() => handleStatusUpdate(apt._id, "Confirmed")}
                            disabled={updating === apt._id}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100 transition disabled:opacity-50"
                            title="Confirm"
                          >
                            <FiCheck size={12} /> Confirm
                          </button>
                        )}

                        {/* Complete Button - only for Confirmed */}
                        {apt.status === "Confirmed" && (
                          <button
                            onClick={() => handleStatusUpdate(apt._id, "Completed")}
                            disabled={updating === apt._id}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-100 transition disabled:opacity-50"
                            title="Mark as Completed"
                          >
                            <FiCheckCircle size={12} /> Complete
                          </button>
                        )}

                        {/* Cancel Button - for Pending & Confirmed */}
                        {(apt.status === "Pending" || apt.status === "Confirmed") && (
                          <button
                            onClick={() => handleStatusUpdate(apt._id, "Cancelled")}
                            disabled={updating === apt._id}
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-medium hover:bg-red-100 transition disabled:opacity-50"
                            title="Cancel"
                          >
                            <FiXCircle size={12} /> Cancel
                          </button>
                        )}

                        {/* Final states - no actions */}
                        {(apt.status === "Completed" || apt.status === "Cancelled") && (
                          <span className="text-xs text-gray-400 italic">No actions</span>
                        )}

                        {/* Loading spinner */}
                        {updating === apt._id && (
                          <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-[#D4AF37]"></div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageBookings;

