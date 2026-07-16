
import { useState, useEffect } from "react";
import { getMyAppointments, cancelAppointment } from "../services/api";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiClock,
  FiCamera,
  FiMapPin,
  FiX,
} from "react-icons/fi";

const MyBookings = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  const fetchMyAppointments = async () => {
    setLoading(true);
    try {
      const res = await getMyAppointments();
      setAppointments(res.data.data);
    } catch (error) {
      toast.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyAppointments();
  }, []);

  const handleCancel = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    setCancelling(appointmentId);
    try {
      const res = await cancelAppointment(appointmentId);
      toast.success(res.data.message || "Booking cancelled");
      fetchMyAppointments();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel");
    } finally {
      setCancelling(null);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Pending: "bg-yellow-100 text-yellow-800",
      Confirmed: "bg-blue-100 text-blue-800",
      Completed: "bg-green-100 text-green-800",
      Cancelled: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPackageEmoji = (pkg) => {
    const emojis = {
      "Wedding Shoot": "👰",
      "Pre-Wedding Shoot": "💍",
      "Birthday Shoot": "🎂",
      "Baby Shoot": "👶",
      "Family Shoot": "👨‍👩‍👧",
      "Graduation Shoot": "🎓",
      "Product Photography": "🛍",
      "Corporate Photography": "🏢",
    };
    return emojis[pkg] || "📷";
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-gray-500">Loading your bookings...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
        <FiCamera className="text-purple-600" /> My Bookings
      </h1>
      <p className="text-gray-500 mb-6">View and manage your photography session bookings</p>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-yellow-700">
            {appointments.filter((a) => a.status === "Pending").length}
          </p>
          <p className="text-xs text-yellow-600">Pending</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-blue-700">
            {appointments.filter((a) => a.status === "Confirmed").length}
          </p>
          <p className="text-xs text-blue-600">Confirmed</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-green-700">
            {appointments.filter((a) => a.status === "Completed").length}
          </p>
          <p className="text-xs text-green-600">Completed</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-red-700">
            {appointments.filter((a) => a.status === "Cancelled").length}
          </p>
          <p className="text-xs text-red-600">Cancelled</p>
        </div>
      </div>

      {/* Bookings List */}
      {appointments.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <span className="text-5xl block mb-4">📷</span>
          <p className="text-gray-500 text-lg">No bookings yet</p>
          <p className="text-gray-400 text-sm mt-2">
            Book your first photography session!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((booking) => (
            <div
              key={booking._id}
              className="bg-white rounded-xl shadow-md p-5 border-l-4 hover:shadow-lg transition"
              style={{
                borderLeftColor:
                  booking.status === "Pending"
                    ? "#f59e0b"
                    : booking.status === "Confirmed"
                    ? "#3b82f6"
                    : booking.status === "Completed"
                    ? "#10b981"
                    : "#ef4444",
              }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">
                      {getPackageEmoji(booking.package)}
                    </span>
                    <div>
                      <h3 className="font-semibold text-lg">{booking.package}</h3>
                      <p className="text-sm text-gray-500">
                        📷 {booking.providerId?.name || "Photographer"}
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${getStatusBadge(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 ml-10">
                    <span className="flex items-center gap-1">
                      <FiCalendar /> {booking.appointmentDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiClock /> {booking.startTime} - {booking.endTime}
                    </span>
                    {booking.eventLocation && (
                      <span className="flex items-center gap-1">
                        <FiMapPin /> {booking.eventLocation}
                      </span>
                    )}
                  </div>

                  {booking.specialRequest && (
                    <p className="text-sm text-gray-400 mt-2 ml-10">
                      💬 {booking.specialRequest}
                    </p>
                  )}
                </div>

                {/* Cancel Button */}
                <div>
                  {(booking.status === "Pending" || booking.status === "Confirmed") && (
                    <button
                      onClick={() => handleCancel(booking._id)}
                      disabled={cancelling === booking._id}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-1 hover:bg-red-600 transition disabled:opacity-50"
                    >
                      {cancelling === booking._id ? "Cancelling..." : <><FiX /> Cancel</>}
                    </button>
                  )}
                  {booking.status === "Completed" && (
                    <span className="text-green-600 font-medium text-sm">✅ Session Done</span>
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

export default MyBookings;

