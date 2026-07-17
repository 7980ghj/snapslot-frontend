
import { useState, useEffect } from "react";
import { getAvailableSlots, createAppointment } from "../services/api";
import toast from "react-hot-toast";
import API from "../services/api";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiEdit3,
  FiArrowRight,
  FiArrowLeft,
  FiCheck,
  FiCamera,
} from "react-icons/fi";



// ============================================
// OPTION B: ULTRA VIBRANT & COLORFUL
// ============================================

const packages = [
  {
    name: "Wedding Shoot",
    price: "$499",
    // Gorgeous red bridal lehenga with golden embroidery close-up
    image: "https://d397bfy4gvgcdm.cloudfront.net/243440-NBq4De3o-orig.jpeg",
  },
  {
    name: "Pre-Wedding Shoot",
    price: "$399",
    // Couple dancing in rain with fairy lights - magical & romantic
    image: "https://i.pinimg.com/originals/bd/4c/e0/bd4ce06dc8c80c1d6aa9c2f1d1dc4ab1.jpg",
  },
  {
    name: "Engagement Shoot",
    price: "$349",
    // Hands holding with sparkling ring - warm golden bokeh background
    image: "https://wallpapers.com/images/hd/traditional-beautiful-engagement-couple-ring-7o6kh4dv11dsf0dp.jpg",
  },
  {
    name: "Birthday Shoot",
    price: "$199",
    // Explosion of colorful confetti & streamers - party energy
    image: "https://static.vecteezy.com/system/resources/thumbnails/051/420/124/small/birthday-celebration-cake-happy-birthday-background-with-copy-space-colorful-background-wallpaper-backdrop-photo.jpg",
  },
  {
    name: "Baby Shoot",
    price: "$149",
    // Tiny baby feet wrapped in soft blanket with fairy lights
    image: "https://m.media-amazon.com/images/I/71BnXARFz6L._AC_UF1000,1000_QL80_.jpg",
  },
  {
    name: "Baby Shower Shoot",
    price: "$249",
    // Pink & blue gender reveal smoke bombs - dramatic & fun
    image: "https://i.pinimg.com/474x/8a/d1/54/8ad1545882e997e0b37084efae3a0f97.jpg",
  },
  {
    name: "Opening Shoot",
    price: "$299",
    // Fireworks & celebration with crowd cheering - grand opening vibes
    image: "https://img.magnific.com/free-vector/opening-soon-background-flat-design_23-2148232988.jpg",
  },
  {
    name: "Advertisement Shoot",
    price: "$399",
    // Colorful paint splash on white - creative & artistic
    image: "https://img.magnific.com/free-psd/promotional-sales-poster_1409-1120.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    name: "Personal Shoot",
    price: "$179",
    // Stylish woman with sunglasses in neon pink/purple light
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Product Photography",
    price: "$199",
    // Red Nike shoe floating with dramatic red smoke - super bold
    image: "https://static.vecteezy.com/system/resources/thumbnails/068/976/789/small/natural-lavender-skin-care-products-arrangement-free-photo.jpg",
  },
];





const BookSession = () => {
  const [step, setStep] = useState(1);
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [eventLocation, setEventLocation] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(false);
  const [slotInfo, setSlotInfo] = useState(null);

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await API.get("/auth/providers");
        setProviders(res.data.data);
        if (res.data.data.length === 1) {
          setSelectedProvider(res.data.data[0]._id);
        }
      } catch (error) {
        toast.error("Failed to fetch photographers");
      }
    };
    fetchProviders();
  }, []);

  const getTodayDate = () => new Date().toISOString().split("T")[0];

  const handleFetchSlots = async () => {
    if (!selectedProvider) return toast.error("Select a photographer");
    if (!selectedDate) return toast.error("Select a date");

    setLoading(true);
    setSelectedSlot(null);

    try {
      const res = await getAvailableSlots(selectedProvider, selectedDate);
      setSlots(res.data.slots);
      setSlotInfo(res.data);
      if (res.data.slots.length === 0) {
        toast.error(res.data.message || "No slots available");
      } else {
        toast.success(`${res.data.slots.length} slots available!`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch slots");
      setSlots([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBookSession = async () => {
    if (!selectedSlot) return toast.error("Select a time slot");
    setBooking(true);

    try {
      const res = await createAppointment({
        providerId: selectedProvider,
        appointmentDate: selectedDate,
        startTime: selectedSlot.startTime,
        package: selectedPackage.name,
        eventLocation: eventLocation.trim(),
        specialRequest: specialRequest.trim(),
      });
      toast.success(res.data.message || "Session booked successfully!");
      setStep(1);
      setSelectedPackage(null);
      setSelectedDate("");
      setSlots([]);
      setSelectedSlot(null);
      setEventLocation("");
      setSpecialRequest("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="min-h-screen -mt-6 -mx-4 relative">
      {/* Beautiful Photography Background */}
      <div className="fixed inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=1920&q=80"
          alt="Photography Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A1D3A]/70 backdrop-blur-[2px]"></div>
        {/* Decorative bokeh effects */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-[#D4AF37]/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <FiCamera className="text-[#D4AF37]" />
            <span className="text-white/80 text-sm font-medium">SnapSlot Booking</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Book Your Photography Session
          </h1>
          <p className="text-white/60 text-sm">Capture your special moments with our professional photographers</p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-4 mb-6">
          <div className="flex items-center justify-between">
            {["Select Package", "Select Date & Time", "Your Details", "Confirm Booking"].map((label, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all shadow-sm ${
                  step > index + 1
                    ? "bg-[#22C55E] text-white"
                    : step === index + 1
                    ? "bg-[#0A1D3A] text-white ring-4 ring-[#D4AF37]/30"
                    : "bg-gray-200 text-gray-500"
                }`}>
                  {step > index + 1 ? <FiCheck size={14} /> : index + 1}
                </div>
                <span className={`ml-2 text-xs hidden md:block font-medium ${
                  step === index + 1 ? "text-[#0A1D3A]" : "text-gray-400"
                }`}>
                  {label}
                </span>
                {index < 3 && (
                  <div className={`w-8 md:w-16 h-0.5 mx-2 transition-all rounded ${
                    step > index + 1 ? "bg-[#22C55E]" : "bg-gray-200"
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Select Package */}
        {step === 1 && (
          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-6">
            <h2 className="text-lg font-bold text-[#0A1D3A] mb-1">Choose the perfect package for your special moment</h2>
            <p className="text-sm text-gray-500 mb-5">Select a photography package to get started</p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {packages.map((pkg, index) => (
                <button
                  key={index}
                  onClick={() => { setSelectedPackage(pkg); setStep(2); }}
                  className={`rounded-xl overflow-hidden border-2 transition-all duration-300 text-left group hover:scale-[1.03] hover:shadow-xl ${
                    selectedPackage?.name === pkg.name
                      ? "border-[#D4AF37] shadow-xl scale-[1.03]"
                      : "border-gray-100 hover:border-[#D4AF37]/50"
                  }`}
                >
                  {/* Package Image */}
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3A]/60 to-transparent"></div>
                    <div className="absolute inset-0 bg-[#D4AF37]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-2 right-2 w-6 h-6 bg-[#0A1D3A]/60 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <FiCamera className="text-[#D4AF37] text-[10px]" />
                    </div>
                  </div>

                  {/* Package Info */}
                  <div className="p-3 text-center bg-white">
                    <h3 className="font-semibold text-[#0A1D3A] text-xs leading-tight">{pkg.name}</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Starting at</p>
                    <p className="text-[#D4AF37] font-bold text-base">{pkg.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Date & Time */}
        {step === 2 && (
          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-6">
            <h2 className="text-lg font-bold text-[#0A1D3A] mb-1">Select Date & Time</h2>
            <p className="text-sm text-gray-500 mb-5">Pick your preferred date and available time slot</p>

            {/* Selected Package Badge */}
            <div className="bg-gradient-to-r from-[#0A1D3A]/5 to-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg p-3 mb-5 flex items-center gap-3">
              {selectedPackage && (
                <>
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.name}
                    className="w-12 h-12 rounded-lg object-cover shadow-md"
                  />
                  <div>
                    <p className="font-semibold text-[#0A1D3A] text-sm">{selectedPackage.name}</p>
                    <p className="text-xs text-[#D4AF37] font-medium">{selectedPackage.price}</p>
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  <FiCamera className="inline mr-1 text-[#D4AF37]" /> Photographer
                </label>
                <select
                  value={selectedProvider}
                  onChange={(e) => setSelectedProvider(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                >
                  <option value="">-- Select Photographer --</option>
                  {providers.map((p) => (
                    <option key={p._id} value={p._id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  <FiCalendar className="inline mr-1 text-[#D4AF37]" /> Select Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={getTodayDate()}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                />
              </div>
            </div>

            <button
              onClick={handleFetchSlots}
              disabled={loading || !selectedProvider || !selectedDate}
              className="btn-gold rounded-lg text-sm disabled:opacity-50 flex items-center gap-2"
            >
              <FiClock /> {loading ? "Loading Slots..." : "View Available Slots"}
            </button>

            {/* Time Slots */}
            {slots.length > 0 && (
              <div className="mt-6 pt-5 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-[#0A1D3A] mb-3 flex items-center gap-2">
                  <FiClock className="text-[#D4AF37]" /> Available Time Slots
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    {slots.length} available
                  </span>
                </h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {slots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => { setSelectedSlot(slot); setStep(3); }}
                      className={`border-2 rounded-lg p-3 text-center text-sm font-medium transition-all hover:scale-105 ${
                        selectedSlot?.startTime === slot.startTime
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A1D3A] shadow-md"
                          : "border-gray-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 text-gray-700"
                      }`}
                    >
                      {slot.startTime}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              <button onClick={() => setStep(1)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0A1D3A] transition font-medium">
                <FiArrowLeft /> Back to Packages
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Your Details */}
        {step === 3 && (
          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-6">
            <h2 className="text-lg font-bold text-[#0A1D3A] mb-1">Your Details</h2>
            <p className="text-sm text-gray-500 mb-5">Tell us about your event</p>

            {/* Summary Badge */}
            <div className="bg-gradient-to-r from-gray-50 to-[#D4AF37]/5 border border-gray-100 rounded-lg p-4 mb-5">
              <div className="flex items-center gap-3 mb-3">
                {selectedPackage && (
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.name}
                    className="w-10 h-10 rounded-lg object-cover shadow-sm"
                  />
                )}
                <div className="flex-1">
                  <p className="font-semibold text-[#0A1D3A] text-sm">{selectedPackage?.name}</p>
                  <p className="text-xs text-[#D4AF37]">{selectedPackage?.price}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="font-medium text-[#0A1D3A]">{selectedDate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Time</p>
                  <p className="font-medium text-[#0A1D3A]">{selectedSlot?.startTime} - {selectedSlot?.endTime}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  <FiMapPin className="inline mr-1 text-[#D4AF37]" /> Event Location
                </label>
                <input
                  type="text"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="e.g., Central Park, New York"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0A1D3A] mb-1.5">
                  <FiEdit3 className="inline mr-1 text-[#D4AF37]" /> Special Requests (Optional)
                </label>
                <textarea
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="Any special requirements or preferences..."
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition resize-none"
                />
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
              <button onClick={() => setStep(2)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0A1D3A] transition font-medium">
                <FiArrowLeft /> Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="btn-gold rounded-lg text-sm flex items-center gap-2"
              >
                Next: Confirm Booking <FiArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Confirm Booking */}
        {step === 4 && (
          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-6">
            <h2 className="text-lg font-bold text-[#0A1D3A] mb-1">Confirm Booking</h2>
            <p className="text-sm text-gray-500 mb-5">Review your booking details before confirming</p>

            {/* Booking Summary Card */}
            <div className="border-2 border-[#D4AF37]/30 rounded-xl overflow-hidden mb-6 shadow-lg">
              {/* Package Image Banner */}
              {selectedPackage && (
                <div className="relative h-44">
                  <img
                    src={selectedPackage.image}
                    alt={selectedPackage.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D3A] via-[#0A1D3A]/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-5 text-white">
                    <h3 className="font-bold text-xl drop-shadow-lg">{selectedPackage.name}</h3>
                    <p className="text-[#D4AF37] font-bold text-lg drop-shadow-lg">{selectedPackage.price}</p>
                  </div>
                </div>
              )}

              <div className="p-5 bg-gradient-to-br from-white to-[#D4AF37]/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#0A1D3A]/5 rounded-lg flex items-center justify-center">
                      <FiCalendar className="text-[#D4AF37]" size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="font-semibold text-[#0A1D3A] text-sm">{selectedDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#0A1D3A]/5 rounded-lg flex items-center justify-center">
                      <FiClock className="text-[#D4AF37]" size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Time</p>
                      <p className="font-semibold text-[#0A1D3A] text-sm">{selectedSlot?.startTime} - {selectedSlot?.endTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#0A1D3A]/5 rounded-lg flex items-center justify-center">
                      <FiMapPin className="text-[#D4AF37]" size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="font-semibold text-[#0A1D3A] text-sm">{eventLocation || "Not specified"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#0A1D3A]/5 rounded-lg flex items-center justify-center">
                      <FiCamera className="text-[#D4AF37]" size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Photographer</p>
                      <p className="font-semibold text-[#0A1D3A] text-sm">
                        {providers.find((p) => p._id === selectedProvider)?.name || "Selected"}
                      </p>
                    </div>
                  </div>
                </div>

                {specialRequest && (
                  <div className="mt-4 pt-4 border-t border-[#D4AF37]/20">
                    <p className="text-xs text-gray-500 mb-1">Special Requests</p>
                    <p className="text-sm text-[#0A1D3A]">{specialRequest}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button onClick={() => setStep(3)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0A1D3A] transition font-medium">
                <FiArrowLeft /> Back
              </button>
              <button
                onClick={handleBookSession}
                disabled={booking}
                className="bg-[#0A1D3A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#132d52] transition disabled:opacity-50 flex items-center gap-2 text-sm shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                {booking ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                    Booking...
                  </>
                ) : (
                  <>
                    <FiCheck /> Confirm Booking
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookSession;

