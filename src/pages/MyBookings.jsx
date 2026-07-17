
import { useState, useEffect } from "react";
import { getMyAppointments, cancelAppointment } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  FiCamera,
  FiCalendar,
  FiClock,
  FiPackage,
  FiXCircle,
  FiCheckCircle,
  FiAlertCircle,
  FiImage,
  FiFilter,
  FiSearch,
  FiChevronDown,
  FiRefreshCw,
  FiEye,
  FiX,
} from "react-icons/fi";

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelLoading, setCancelLoading] = useState("");
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await getMyAppointments();
      setBookings(res.data.data || []);
    } catch (error) {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking? A cancellation fee of ₹1,000 may apply.")) {
      return;
    }
    setCancelLoading(id);
    try {
      await cancelAppointment(id);
      toast.success("Booking cancelled successfully");
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: "Cancelled" } : b))
      );
      setSelectedBooking(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel booking");
    } finally {
      setCancelLoading("");
    }
  };

  const filteredBookings = bookings
    .filter((b) => filter === "All" || b.status === filter)
    .filter((b) =>
      b.package?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.startTime?.includes(searchTerm)
    )
    .sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate));

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter((b) => b.status === "Confirmed").length,
    pending: bookings.filter((b) => b.status === "Pending").length,
    completed: bookings.filter((b) => b.status === "Completed").length,
    cancelled: bookings.filter((b) => b.status === "Cancelled").length,
  };

  const StatusBadge = ({ status }) => {
    const config = {
      Pending: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", icon: <FiClock size={11} /> },
      Confirmed: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", icon: <FiCheckCircle size={11} /> },
      Completed: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200", icon: <FiCheckCircle size={11} /> },
      Cancelled: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", icon: <FiXCircle size={11} /> },
    };
    const s = config[status] || config.Pending;
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${s.bg} ${s.text} border ${s.border}`}>
        {s.icon} {status}
      </span>
    );
  };

  const getPackageImage = (pkg) => {
    const images = {
      "Wedding Shoot": "https://images.unsplash.com/photo-1519741497674-611481863552?w=300",
      "Pre-Wedding Shoot": "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=300",
      "Birthday Shoot": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300",
      "Baby Shoot": "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=300",
      "Product Photography": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
      "Engagement Shoot": "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=300",
      "Baby Shower Shoot": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300",
      "Opening Shoot": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300",
      "Advertisement Shoot": "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=300",
      "Personal Shoot": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
    };
    return images[pkg] || "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=300";
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* ═══════════════════════════════════════════════
          HERO HEADER
      ═══════════════════════════════════════════════ */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=1200"
            alt="Photography"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1D3A]/95 via-[#0A1D3A]/85 to-[#0A1D3A]/70"></div>
        </div>
        <div className="relative px-8 py-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em]">My Sessions</span>
          </div>
          <h1
            className="text-3xl md:text-4xl font-bold text-white mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            My Bookings 📸
          </h1>
          <p className="text-gray-300 text-sm max-w-md">
            Track and manage all your photography session bookings in one place.
          </p>

          {/* Mini Stats */}
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
              <FiImage className="text-[#D4AF37]" size={14} />
              <span className="text-white text-sm font-medium">{stats.total} Total</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
              <FiCheckCircle className="text-emerald-400" size={14} />
              <span className="text-white text-sm font-medium">{stats.confirmed} Confirmed</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
              <FiClock className="text-amber-400" size={14} />
              <span className="text-white text-sm font-medium">{stats.pending} Pending</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
              <FiCamera className="text-sky-400" size={14} />
              <span className="text-white text-sm font-medium">{stats.completed} Completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          FILTERS & SEARCH
      ═══════════════════════════════════════════════ */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 w-full">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by package name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                  filter === status
                    ? "bg-[#0A1D3A] text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Refresh */}
          <button
            onClick={fetchBookings}
            className="p-2.5 bg-[#D4AF37]/10 rounded-xl text-[#D4AF37] hover:bg-[#D4AF37]/20 transition"
          >
            <FiRefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          BOOKINGS LIST
      ═══════════════════════════════════════════════ */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-400 text-sm">Loading your bookings...</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FiCamera className="text-gray-300 text-3xl" />
          </div>
          <h3 className="text-gray-600 font-bold text-lg mb-1">No Bookings Found</h3>
          <p className="text-gray-400 text-sm">
            {filter !== "All"
              ? `No ${filter.toLowerCase()} bookings. Try a different filter.`
              : "You haven't booked any sessions yet. Start by booking a photography session!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredBookings.map((booking) => (
            <div
              key={booking._id}
              className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300"
            >
              {/* Card Header with Image */}
              <div className="relative h-36 overflow-hidden">
                <img
                  src={getPackageImage(booking.package)}
                  alt={booking.package}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-white font-bold text-base">{booking.package}</p>
                    <p className="text-white/70 text-xs flex items-center gap-1 mt-0.5">
                      <FiCamera size={10} /> Photography Session
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                {/* Date & Time */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 flex-1">
                    <FiCalendar className="text-[#D4AF37]" size={14} />
                    <div>
                      <p className="text-[10px] text-gray-400 font-medium">Date</p>
                      <p className="text-sm text-[#0A1D3A] font-semibold">
                        {new Date(booking.appointmentDate).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 flex-1">
                    <FiClock className="text-[#D4AF37]" size={14} />
                    <div>
                      <p className="text-[10px] text-gray-400 font-medium">Time</p>
                      <p className="text-sm text-[#0A1D3A] font-semibold">
                        {booking.startTime} - {booking.endTime}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedBooking(booking)}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#0A1D3A]/5 text-[#0A1D3A] py-2.5 rounded-xl text-xs font-semibold hover:bg-[#0A1D3A]/10 transition"
                  >
                    <FiEye size={13} /> View Details
                  </button>
                  {(booking.status === "Pending" || booking.status === "Confirmed") && (
                    <button
                      onClick={() => handleCancel(booking._id)}
                      disabled={cancelLoading === booking._id}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-rose-50 text-rose-600 py-2.5 rounded-xl text-xs font-semibold hover:bg-rose-100 transition disabled:opacity-50"
                    >
                      {cancelLoading === booking._id ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-t-2 border-rose-600"></div>
                      ) : (
                        <>
                          <FiXCircle size={13} /> Cancel
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════════════════════════════════════
          BOOKING DETAIL MODAL
      ═══════════════════════════════════════════════ */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Modal Header Image */}
            <div className="relative h-44">
              <img
                src={getPackageImage(selectedBooking.package)}
                alt={selectedBooking.package}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition"
              >
                <FiX size={16} />
              </button>
              <div className="absolute bottom-4 left-5">
                <p className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {selectedBooking.package}
                </p>
                <p className="text-white/70 text-xs mt-0.5">Booking Details</p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Status */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs text-gray-400 font-medium">Current Status</span>
                <StatusBadge status={selectedBooking.status} />
              </div>

              {/* Details Grid */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5">
                  <div className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
                    <FiCalendar className="text-[#D4AF37]" size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium">Date</p>
                    <p className="text-sm text-[#0A1D3A] font-semibold">
                      {new Date(selectedBooking.appointmentDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5">
                  <div className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
                    <FiClock className="text-[#D4AF37]" size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium">Time Slot</p>
                    <p className="text-sm text-[#0A1D3A] font-semibold">
                      {selectedBooking.startTime} - {selectedBooking.endTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5">
                  <div className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
                    <FiPackage className="text-[#D4AF37]" size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium">Package</p>
                    <p className="text-sm text-[#0A1D3A] font-semibold">{selectedBooking.package}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5">
                  <div className="w-9 h-9 bg-[#D4AF37]/10 rounded-lg flex items-center justify-center">
                    <FiCamera className="text-[#D4AF37]" size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium">Booked On</p>
                    <p className="text-sm text-[#0A1D3A] font-semibold">
                      {new Date(selectedBooking.createdAt).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Cancel Warning */}
              {(selectedBooking.status === "Pending" || selectedBooking.status === "Confirmed") && (
                <div className="mt-5 bg-rose-50 border border-rose-200 rounded-xl p-3.5 flex items-start gap-2.5">
                  <FiAlertCircle className="text-rose-500 flex-shrink-0 mt-0.5" size={14} />
                  <p className="text-xs text-rose-700 leading-relaxed">
                    Cancelling this booking will incur a <strong>₹1,000 cancellation fee</strong> as per the consultation agreement.
                  </p>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex items-center gap-3 mt-5">
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="flex-1 py-3 rounded-xl text-sm font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
                >
                  Close
                </button>
                {(selectedBooking.status === "Pending" || selectedBooking.status === "Confirmed") && (
                  <button
                    onClick={() => handleCancel(selectedBooking._id)}
                    disabled={cancelLoading === selectedBooking._id}
                    className="flex-1 py-3 rounded-xl text-sm font-semibold bg-rose-500 text-white hover:bg-rose-600 transition disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {cancelLoading === selectedBooking._id ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                    ) : (
                      <>
                        <FiXCircle size={14} /> Cancel Booking
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;

