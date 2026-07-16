
import { useState, useEffect } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import {
  FiClock,
  FiCalendar,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCheck,
  FiX,
  FiToggleLeft,
  FiToggleRight,
} from "react-icons/fi";

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const slotDurations = [15, 20, 30, 45, 60, 90, 120];

const ManageAvailability = () => {
  const [availabilities, setAvailabilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    dayOfWeek: "",
    startTime: "",
    endTime: "",
    slotDuration: 30,
    isAvailable: true,
  });

  // Fetch all availabilities
  const fetchAvailabilities = async () => {
    try {
      setLoading(true);
      const res = await API.get("/availability");
      setAvailabilities(res.data.data || []);
    } catch (error) {
      toast.error("Failed to fetch availability");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailabilities();
  }, []);

  // Reset form
  const resetForm = () => {
    setFormData({
      dayOfWeek: "",
      startTime: "",
      endTime: "",
      slotDuration: 30,
      isAvailable: true,
    });
    setEditingId(null);
    setShowForm(false);
  };

  // Handle form submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.dayOfWeek) return toast.error("Select a working day");
    if (!formData.startTime) return toast.error("Enter start time");
    if (!formData.endTime) return toast.error("Enter end time");
    if (formData.startTime >= formData.endTime) {
      return toast.error("Start time must be before end time");
    }

    setSubmitting(true);

    try {
      if (editingId) {
        // Update
        await API.put(`/availability/${editingId}`, formData);
        toast.success("Availability updated successfully!");
      } else {
        // Create
        await API.post("/availability", formData);
        toast.success("Availability created successfully!");
      }
      resetForm();
      fetchAvailabilities();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save availability");
    } finally {
      setSubmitting(false);
    }
  };

  // Edit availability
  const handleEdit = (item) => {
    setFormData({
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime,
      endTime: item.endTime,
      slotDuration: item.slotDuration,
      isAvailable: item.isAvailable,
    });
    setEditingId(item._id);
    setShowForm(true);
  };

  // Delete availability
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this availability?")) return;

    try {
      await API.delete(`/availability/${id}`);
      toast.success("Availability deleted successfully!");
      fetchAvailabilities();
    } catch (error) {
      toast.error("Failed to delete availability");
    }
  };

  // Toggle availability status
  const handleToggle = async (item) => {
    try {
      await API.put(`/availability/${item._id}`, {
        ...item,
        isAvailable: !item.isAvailable,
      });
      toast.success(
        `${item.dayOfWeek} ${!item.isAvailable ? "enabled" : "disabled"} successfully!`
      );
      fetchAvailabilities();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  // Calculate total slots for display
  const calculateSlots = (startTime, endTime, duration) => {
    const [startH, startM] = startTime.split(":").map(Number);
    const [endH, endM] = endTime.split(":").map(Number);
    const totalMinutes = (endH * 60 + endM) - (startH * 60 + startM);
    return Math.floor(totalMinutes / duration);
  };

  // Format time to 12-hour
  const formatTime = (time) => {
    const [h, m] = time.split(":");
    const hour = parseInt(h);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${m} ${ampm}`;
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0A1D3A]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Manage Availability
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Set your working days, hours, and slot duration
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          className="btn-gold rounded-lg text-sm flex items-center gap-2"
        >
          {showForm ? <FiX /> : <FiPlus />}
          {showForm ? "Cancel" : "Add Availability"}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-lg border border-[#D4AF37]/20 p-6 mb-6">
          <h2 className="text-lg font-semibold text-[#0A1D3A] mb-4 flex items-center gap-2">
            <FiCalendar className="text-[#D4AF37]" />
            {editingId ? "Edit Availability" : "Add New Availability"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Day of Week */}
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  Working Day <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.dayOfWeek}
                  onChange={(e) => setFormData({ ...formData, dayOfWeek: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                >
                  <option value="">-- Select Day --</option>
                  {daysOfWeek.map((day) => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              {/* Start Time */}
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  Start Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                />
              </div>

              {/* End Time */}
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  End Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                />
              </div>

              {/* Slot Duration */}
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  Slot Duration (minutes) <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.slotDuration}
                  onChange={(e) => setFormData({ ...formData, slotDuration: Number(e.target.value) })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                >
                  {slotDurations.map((d) => (
                    <option key={d} value={d}>{d} Minutes</option>
                  ))}
                </select>
              </div>

              {/* Is Available Toggle */}
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  Status
                </label>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, isAvailable: !formData.isAvailable })}
                  className={`w-full flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium border transition ${
                    formData.isAvailable
                      ? "bg-green-50 border-green-300 text-green-700"
                      : "bg-red-50 border-red-300 text-red-700"
                  }`}
                >
                  {formData.isAvailable ? (
                    <>
                      <FiToggleRight size={20} /> Active
                    </>
                  ) : (
                    <>
                      <FiToggleLeft size={20} /> Inactive
                    </>
                  )}
                </button>
              </div>

              {/* Slot Preview */}
              {formData.startTime && formData.endTime && formData.startTime < formData.endTime && (
                <div>
                  <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                    Slots Preview
                  </label>
                  <div className="bg-[#0A1D3A]/5 border border-[#0A1D3A]/10 rounded-lg px-4 py-3 text-sm">
                    <p className="text-[#0A1D3A] font-semibold">
                      {calculateSlots(formData.startTime, formData.endTime, formData.slotDuration)} slots
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {formatTime(formData.startTime)} - {formatTime(formData.endTime)}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#0A1D3A] text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#132d52] transition disabled:opacity-50 flex items-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <FiCheck /> {editingId ? "Update Availability" : "Save Availability"}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2.5 rounded-lg font-semibold text-sm text-gray-600 hover:bg-gray-100 transition flex items-center gap-2"
              >
                <FiX /> Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Availability List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-[#0A1D3A] text-white px-6 py-4 flex items-center justify-between">
          <h3 className="font-semibold flex items-center gap-2">
            <FiClock /> Current Availability Schedule
          </h3>
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
            {availabilities.length} {availabilities.length === 1 ? "day" : "days"} configured
          </span>
        </div>

        {loading ? (
          <div className="p-10 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[#D4AF37] mx-auto mb-3"></div>
            <p className="text-gray-500 text-sm">Loading availability...</p>
          </div>
        ) : availabilities.length === 0 ? (
          <div className="p-10 text-center">
            <FiCalendar className="text-gray-300 text-4xl mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No availability configured yet</p>
            <p className="text-gray-400 text-sm mt-1">Click "Add Availability" to set your working hours</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Day</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Start Time</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">End Time</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Slots</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {availabilities.map((item) => (
                  <tr key={item._id} className="hover:bg-[#D4AF37]/5 transition">
                    {/* Day */}
                    <td className="px-6 py-4">
                      <span className="font-semibold text-[#0A1D3A] text-sm">{item.dayOfWeek}</span>
                    </td>

                    {/* Start Time */}
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded">
                        {formatTime(item.startTime)}
                      </span>
                    </td>

                    {/* End Time */}
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded">
                        {formatTime(item.endTime)}
                      </span>
                    </td>

                    {/* Duration */}
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{item.slotDuration} min</span>
                    </td>

                    {/* Slots Count */}
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-[#D4AF37]">
                        {calculateSlots(item.startTime, item.endTime, item.slotDuration)} slots
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggle(item)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                          item.isAvailable
                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                            : "bg-red-100 text-red-700 hover:bg-red-200"
                        }`}
                      >
                        {item.isAvailable ? (
                          <>
                            <FiToggleRight size={14} /> Active
                          </>
                        ) : (
                          <>
                            <FiToggleLeft size={14} /> Inactive
                          </>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition"
                          title="Edit"
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition"
                          title="Delete"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="mt-6 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-xl p-4">
        <h4 className="text-sm font-semibold text-[#0A1D3A] mb-2 flex items-center gap-2">
          <FiClock className="text-[#D4AF37]" /> How Slot Generation Works
        </h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Slots are generated <strong>dynamically</strong> based on your start time, end time, and slot duration.</li>
          <li>• Example: Start 09:00, End 13:00, Duration 30 min → generates 8 slots automatically.</li>
          <li>• Inactive days will not show any available slots to customers.</li>
          <li>• Booked slots are automatically removed from available slots shown to users.</li>
        </ul>
      </div>
    </div>
  );
};

export default ManageAvailability;

