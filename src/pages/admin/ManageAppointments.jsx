
import { useState, useEffect } from "react";
import { getAllAppointments, updateAppointmentStatus } from "../../services/api";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiCheck,
  FiX,
  FiCheckCircle,
  FiSearch,
  FiFilter,
} from "react-icons/fi";

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [updating, setUpdating] = useState(null);

  // Fetch appointments
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filterStatus !== "all") params.status = filterStatus;
      if (filterDate) params.date = filterDate;
      if (searchTerm) params.search = searchTerm;

      const res = await getAllAppointments(params);
      setAppointments(res.data.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch appointments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [filterStatus, filterDate]);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchAppointments();
  };

  // Update appointment status
  const handleStatusUpdate = async (appointmentId, newStatus) => {
    setUpdating(appointmentId);
    try {
      const res = await updateAppointmentStatus(appointmentId, {
        status: newStatus,
      });
      toast.success(res.data.message || `Appointment ${newStatus.toLowerCase()}`);
      fetchAppointments(); // Refresh list
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update appointment"
      );
    } finally {
      setUpdating(null);
    }
  };

  // Status badge color
  const getStatusBadge = (status) => {
    const colors = {
      Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
      Confirmed: "bg-blue-100 text-blue-800 border-blue-300",
      Completed: "bg-green-100 text-green-800 border-green-300",
      Cancelled: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  // Get available actions based on current status
  const getActions = (appointment) => {
    const actions = [];
    switch (appointment.status) {
      case "Pending":
        actions.push({
          label: "Confirm",
          status: "Confirmed",
          icon: <FiCheck />,
          color: "bg-blue-600 hover:bg-blue-700",
        });
        actions.push({
          label: "Cancel",
          status: "Cancelled",
          icon: <FiX />,
          color: "bg-red-600 hover:bg-red-700",
        });
        break;
      case "Confirmed":
        actions.push({
          label: "Complete",
          status: "Completed",
          icon: <FiCheckCircle />,
          color: "bg-green-600 hover:bg-green-700",
        });
        actions.push({
          label: "Cancel",
          status: "Cancelled",
          icon: <FiX />,
          color: "bg-red-600 hover:bg-red-700",
        });
        break;
      default:
        break;
    }
    return actions;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Appointments</h1>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FiFilter className="inline mr-1" /> Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full border rounded-md px-3 py-2 outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Date Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FiCalendar className="inline mr-1" /> Date
            </label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full border rounded-md px-3 py-2 outline-none"
            />
          </div>

          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FiSearch className="inline mr-1" /> Search Patient
            </label>
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Name or email..."
                className="w-full border rounded-md px-3 py-2 outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700"
              >
                <FiSearch />
              </button>
            </form>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setFilterStatus("all");
                setFilterDate("");
                setSearchTerm("");
              }}
              className="w-full bg-gray-200 text-gray-700 py-2 rounded-md hover:bg-gray-300 transition"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-yellow-700">
            {appointments.filter((a) => a.status === "Pending").length}
          </p>
          <p className="text-sm text-yellow-600">Pending</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-blue-700">
            {appointments.filter((a) => a.status === "Confirmed").length}
          </p>
          <p className="text-sm text-blue-600">Confirmed</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-green-700">
            {appointments.filter((a) => a.status === "Completed").length}
          </p>
          <p className="text-sm text-green-600">Completed</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-red-700">
            {appointments.filter((a) => a.status === "Cancelled").length}
          </p>
          <p className="text-sm text-red-600">Cancelled</p>
        </div>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Loading appointments...</p>
        </div>
      ) : appointments.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 text-lg">No appointments found.</p>
          <p className="text-gray-400 text-sm mt-2">
            Try changing the filters or wait for users to book.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="bg-white rounded-lg shadow-md p-5 border-l-4"
              style={{
                borderLeftColor:
                  appointment.status === "Pending"
                    ? "#f59e0b"
                    : appointment.status === "Confirmed"
                    ? "#3b82f6"
                    : appointment.status === "Completed"
                    ? "#10b981"
                    : "#ef4444",
              }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Appointment Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FiUser className="text-gray-400" />
                    <span className="font-semibold">
                      {appointment.userId?.name || "Unknown User"}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({appointment.userId?.email})
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${getStatusBadge(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <FiCalendar /> {appointment.appointmentDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock /> {appointment.startTime} - {appointment.endTime}
                    </span>
                    {appointment.reason && (
                      <span className="text-gray-500">
                        📝 {appointment.reason}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {getActions(appointment).map((action) => (
                    <button
                      key={action.status}
                      onClick={() =>
                        handleStatusUpdate(appointment._id, action.status)
                      }
                      disabled={updating === appointment._id}
                      className={`${action.color} text-white px-3 py-1.5 rounded-md text-sm flex items-center gap-1 transition disabled:opacity-50`}
                    >
                      {action.icon} {action.label}
                    </button>
                  ))}
                  {getActions(appointment).length === 0 && (
                    <span className="text-sm text-gray-400 italic">
                      No actions available
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageAppointments;

