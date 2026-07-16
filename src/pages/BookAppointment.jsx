
import { useState, useEffect } from "react";
import { getAvailableSlots, createAppointment } from "../services/api";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import API from "../services/api";

const BookAppointment = () => {
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(false);
  const [slotInfo, setSlotInfo] = useState(null);

  // Fetch providers on mount
  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await API.get("/auth/providers");
        setProviders(res.data.data);
      } catch (error) {
        toast.error("Failed to fetch providers");
      }
    };
    fetchProviders();
  }, []);

  // Get today's date in YYYY-MM-DD format for min date
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  // Fetch available slots
  const handleFetchSlots = async () => {
    if (!selectedProvider) {
      toast.error("Please select a provider");
      return;
    }
    if (!selectedDate) {
      toast.error("Please select a date");
      return;
    }

    setLoading(true);
    setSelectedSlot(null);

    try {
      const res = await getAvailableSlots(selectedProvider, selectedDate);
      setSlots(res.data.slots);
      setSlotInfo({
        date: res.data.date,
        dayOfWeek: res.data.dayOfWeek,
        totalSlots: res.data.totalSlots,
        availableSlots: res.data.availableSlots,
        bookedSlots: res.data.bookedSlots,
      });

      if (res.data.slots.length === 0) {
        toast.error(res.data.message || "No available slots for this date");
      } else {
        toast.success(`${res.data.slots.length} slots available!`);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch available slots"
      );
      setSlots([]);
      setSlotInfo(null);
    } finally {
      setLoading(false);
    }
  };

  // Book appointment
  const handleBookAppointment = async () => {
    if (!selectedSlot) {
      toast.error("Please select a time slot");
      return;
    }

    if (!reason.trim()) {
      toast.error("Please enter a reason for the appointment");
      return;
    }

    setBooking(true);

    try {
      const res = await createAppointment({
        providerId: selectedProvider,
        appointmentDate: selectedDate,
        startTime: selectedSlot.startTime,
        reason: reason.trim(),
      });

      toast.success(res.data.message || "Appointment booked successfully!");

      // Reset form
      setSelectedSlot(null);
      setReason("");

      // Refresh slots to show updated availability
      handleFetchSlots();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to book appointment"
      );
    } finally {
      setBooking(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Book Appointment</h1>

      {/* Selection Form */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">
          Step 1: Select Provider & Date
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Select Provider */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FiUser className="inline mr-1" /> Select Provider
            </label>
            <select
              value={selectedProvider}
              onChange={(e) => {
                setSelectedProvider(e.target.value);
                setSlots([]);
                setSlotInfo(null);
                setSelectedSlot(null);
              }}
              className="w-full border rounded-md px-3 py-2 outline-none"
            >
              <option value="">-- Choose Provider --</option>
              {providers.map((provider) => (
                <option key={provider._id} value={provider._id}>
                  {provider.name}
                </option>
              ))}
            </select>
          </div>

          {/* Select Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <FiCalendar className="inline mr-1" /> Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSlots([]);
                setSlotInfo(null);
                setSelectedSlot(null);
              }}
              min={getTodayDate()}
              className="w-full border rounded-md px-3 py-2 outline-none"
            />
          </div>

          {/* Fetch Slots Button */}
          <div className="flex items-end">
            <button
              onClick={handleFetchSlots}
              disabled={loading || !selectedProvider || !selectedDate}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Loading..." : "View Available Slots"}
            </button>
          </div>
        </div>
      </div>

      {/* Slot Info Summary */}
      {slotInfo && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap gap-4 text-sm">
            <span>
              📅 <strong>Date:</strong> {slotInfo.date} ({slotInfo.dayOfWeek})
            </span>
            <span>
              📊 <strong>Total Slots:</strong> {slotInfo.totalSlots}
            </span>
            <span className="text-green-600">
              ✅ <strong>Available:</strong> {slotInfo.availableSlots}
            </span>
            <span className="text-red-600">
              ❌ <strong>Booked:</strong> {slotInfo.bookedSlots}
            </span>
          </div>
        </div>
      )}

      {/* Available Slots Grid */}
      {slots.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FiClock /> Step 2: Select a Time Slot
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {slots.map((slot, index) => (
              <button
                key={index}
                onClick={() => setSelectedSlot(slot)}
                className={`border rounded-md p-3 text-center transition ${
                  selectedSlot?.startTime === slot.startTime
                    ? "border-blue-600 bg-blue-100 ring-2 ring-blue-400"
                    : "border-green-300 bg-green-50 hover:bg-green-100"
                }`}
              >
                <p
                  className={`font-semibold ${
                    selectedSlot?.startTime === slot.startTime
                      ? "text-blue-700"
                      : "text-green-700"
                  }`}
                >
                  {slot.startTime}
                </p>
                <p className="text-xs text-gray-500">to {slot.endTime}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Booking Form */}
      {selectedSlot && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FiCheckCircle className="text-green-600" /> Step 3: Confirm Booking
          </h2>

          {/* Selected Slot Summary */}
          <div className="bg-gray-50 rounded-md p-4 mb-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-gray-500">Provider:</span>
                <p className="font-semibold">
                  {providers.find((p) => p._id === selectedProvider)?.name}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Date:</span>
                <p className="font-semibold">{selectedDate}</p>
              </div>
              <div>
                <span className="text-gray-500">Time:</span>
                <p className="font-semibold">
                  {selectedSlot.startTime} - {selectedSlot.endTime}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Status:</span>
                <p className="font-semibold text-yellow-600">Pending</p>
              </div>
            </div>
          </div>

          {/* Reason Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason for Appointment *
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., General Consultation, Follow-up, Health Checkup..."
              className="w-full border rounded-md px-3 py-2 outline-none resize-none"
              rows={3}
              required
            />
          </div>

          {/* Confirm Button */}
          <div className="flex gap-3">
            <button
              onClick={handleBookAppointment}
              disabled={booking || !reason.trim()}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {booking ? (
                "Booking..."
              ) : (
                <>
                  <FiCheckCircle /> Confirm Booking
                </>
              )}
            </button>
            <button
              onClick={() => {
                setSelectedSlot(null);
                setReason("");
              }}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>

          {/* Warning */}
          <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
            <FiAlertCircle /> Slot availability is confirmed at the time of
            booking. Another user may book this slot before you.
          </p>
        </div>
      )}

      {/* No Slots Message */}
      {slotInfo && slots.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-500 text-lg">
            No available slots for this date.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Try selecting a different date or provider.
          </p>
        </div>
      )}
    </div>
  );
};

export default BookAppointment;

