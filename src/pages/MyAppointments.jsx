
import { useState, useEffect } from "react";
import { getMyAppointments, cancelAppointment } from "../services/api";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiX,
  FiAlertCircle,
} from "react-icons/fi";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  // Fetch my appointments
  const fetchMyAppointments = async () => {
    setLoading(true);
    try {
      const res = await getMyAppointments();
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
    fetchMyAppointments();
  }, []);

  // Cancel appointment
  const handleCancel = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    setCancelling(appointmentId);
    try {
      const res = await cancelAppointment(appointmentId);
      toast.success(
        res.data.message || "Appointment cancelled successfully"
      );
      fetchMyAppointments(); // Refresh list
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to cancel appointment"
      );
    } finally {
      setCancelling(null);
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

  // Status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return "⏳";
      case "Confirmed":
        return "✅";
      case "Completed":
        return "🎉";
      case "Cancelled":
        return "❌";
      default:
        return "📋";
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Loading your appointments...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Appointments</h1>

      {/* Summary Cards */}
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
      {appointments.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <FiCalendar className="text-4xl text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-lg">No appointments yet.</p>
          <p className="text-gray-400 text-sm mt-2">
            Book your first appointment from the "Book Slot" page.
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
                    <span className="text-lg">
                      {getStatusIcon(appointment.status)}
                    </span>
                    <span className="font-semibold">
                      Dr. {appointment.providerId?.name || "Unknown"}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${getStatusBadge(
                        appointment.status
                      )}`}
                    >
                      {appointment.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 ml-8">
                    <span className="flex items-center gap-1">
                      <FiCalendar /> {appointment.appointmentDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock /> {appointment.startTime} -{" "}
                      {appointment.endTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiUser /> {appointment.providerId?.email}
                    </span>
                  </div>

                  {appointment.reason && (
                    <p className="text-sm text-gray-500 mt-2 ml-8">
                      📝 Reason: {appointment.reason}
                    </p>
                  )}
                </div>

                {/* Cancel Button */}
                <div>
                  {(appointment.status === "Pending" ||
                    appointment.status === "Confirmed") && (
                    <button
                      onClick={() => handleCancel(appointment._id)}
                      disabled={cancelling === appointment._id}
                      className="bg-red-600 text-white px-4 py-2 rounded-md text-sm flex items-center gap-1 hover:bg-red-700 transition disabled:opacity-50"
                    >
                      {cancelling === appointment._id ? (
                        "Cancelling..."
                      ) : (
                        <>
                          <FiX /> Cancel
                        </>
                      )}
                    </button>
                  )}
                  {appointment.status === "Completed" && (
                    <span className="text-sm text-green-600 font-medium">
                      ✅ Done
                    </span>
                  )}
                  {appointment.status === "Cancelled" && (
                    <span className="text-sm text-red-500 font-medium">
                      Cancelled
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info Note */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-700 flex items-center gap-2">
          <FiAlertCircle />
          <strong>Note:</strong> You can cancel Pending or Confirmed
          appointments. Cancelled slots become available for others.
        </p>
      </div>
    </div>
  );
};

export default MyAppointments;

