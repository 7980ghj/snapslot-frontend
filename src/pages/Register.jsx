
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
import toast from "react-hot-toast";
import {
  FiCamera,
  FiUser,
  FiMail,
  FiLock,
  FiPhone,
  FiEye,
  FiEyeOff,
  FiAlertTriangle,
  FiCheckCircle,
  FiFileText,
  FiX,
} from "react-icons/fi";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showAgreement, setShowAgreement] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerUser(formData);
      toast.success("Registration successful!");

      // If user role, show consultation agreement
      if (formData.role === "user") {
        setShowAgreement(true);
      } else {
        // Admin goes directly to login
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleAgree = () => {
    if (!agreed) {
      toast.error("Please check the agreement checkbox to proceed");
      return;
    }
    // Store agreement in localStorage
    localStorage.setItem("consultationAgreed", "true");
    toast.success("Agreement accepted! You can now login.");
    setShowAgreement(false);
    navigate("/login");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center relative">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200"
          alt="Photography Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A1D3A]/85"></div>
      </div>

      {/* Register Form */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 mx-4">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-[#0A1D3A] rounded-xl flex items-center justify-center mx-auto mb-3">
            <FiCamera className="text-[#D4AF37] text-2xl" />
          </div>
          <h2
            className="text-2xl font-bold text-[#0A1D3A]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Create Account
          </h2>
          <p className="text-gray-500 text-sm mt-1">Join SnapSlot today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role Selection */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "user" })}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition border-2 ${
                formData.role === "user"
                  ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#0A1D3A]"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              👤 User
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: "admin" })}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition border-2 ${
                formData.role === "admin"
                  ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#0A1D3A]"
                  : "border-gray-200 text-gray-500 hover:border-gray-300"
              }`}
            >
              📸 Photographer
            </button>
          </div>

          {/* Name */}
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-12 py-3 text-sm outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0A1D3A] text-white py-3 rounded-lg font-semibold text-sm hover:bg-[#132d52] transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-[#D4AF37] font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>

      {/* ═══════════════════════════════════════════════
          CONSULTATION AGREEMENT POPUP
      ═══════════════════════════════════════════════ */}
      {showAgreement && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0A1D3A] to-[#132d52] px-6 py-5 sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-xl flex items-center justify-center">
                    <FiFileText className="text-[#D4AF37] text-lg" />
                  </div>
                  <div>
                    <h3
                      className="text-white font-bold text-lg"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Consultation Agreement
                    </h3>
                    <p className="text-gray-300 text-xs">Please read carefully before proceeding</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              {/* Warning Banner */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 flex items-start gap-3">
                <FiAlertTriangle className="text-amber-600 text-lg flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-800 font-semibold text-sm">Important Cancellation Policy</p>
                  <p className="text-amber-700 text-xs mt-1">
                    Please read the following terms carefully. This agreement is mandatory for all users.
                  </p>
                </div>
              </div>

              {/* Agreement Content */}
              <div className="bg-gray-50 rounded-xl p-5 mb-5 border border-gray-200">
                <h4 className="font-bold text-[#0A1D3A] text-sm mb-3 flex items-center gap-2">
                  <FiCamera className="text-[#D4AF37]" /> SnapSlot Photography — Booking Terms & Conditions
                </h4>

                <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">1</span>
                    <p>
                      <strong>Booking Confirmation:</strong> Once you book a photography session on SnapSlot, 
                      a time slot is exclusively reserved for you. This means no other client can book that slot.
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">2</span>
                    <p>
                      <strong>Cancellation Policy:</strong> If you cancel your appointment <strong>before it is confirmed</strong> by the photographer (i.e., while status is still "Pending"), 
                      a <strong className="text-red-600">cancellation fee of ₹1,000 (One Thousand Rupees)</strong> will be charged.
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">3</span>
                    <p>
                      <strong>Reason for Fee:</strong> Cancellation wastes the photographer's reserved time slot 
                      which could have been allocated to another client. The fee compensates for the lost opportunity.
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">4</span>
                    <p>
                      <strong>Rescheduling:</strong> Instead of cancelling, you may request to reschedule your 
                      appointment (subject to availability) without any additional charges.
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">5</span>
                    <p>
                      <strong>No-Show Policy:</strong> If you fail to appear at the scheduled time without prior 
                      cancellation or rescheduling, the full session fee will be charged.
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">6</span>
                    <p>
                      <strong>Admin Cancellation:</strong> If the photographer (admin) cancels the session due to 
                      unforeseen circumstances, no fee will be charged to the client and a full refund will be provided.
                    </p>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">7</span>
                    <p>
                      <strong>Agreement Validity:</strong> By accepting this agreement, you acknowledge and accept 
                      all the above terms. This agreement remains valid for all future bookings made through your account.
                    </p>
                  </div>
                </div>
              </div>

              {/* Fee Highlight Box */}
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-5 text-center">
                <p className="text-red-700 font-bold text-lg">₹1,000</p>
                <p className="text-red-600 text-xs font-medium mt-1">
                  Cancellation fee for appointments cancelled before confirmation
                </p>
              </div>

              {/* Checkbox Agreement */}
              <div
                onClick={() => setAgreed(!agreed)}
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition ${
                  agreed
                    ? "border-green-400 bg-green-50"
                    : "border-gray-200 bg-white hover:border-[#D4AF37]/50"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 transition ${
                    agreed
                      ? "bg-green-500 border-green-500"
                      : "border-2 border-gray-300 bg-white"
                  }`}
                >
                  {agreed && <FiCheckCircle className="text-white text-xs" />}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  I have read and understood the <strong>Consultation Agreement</strong> and 
                  <strong> Cancellation Policy</strong>. I agree to pay <strong className="text-red-600">₹1,000</strong> as 
                  cancellation fee if I cancel my appointment before it is confirmed by the photographer.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={handleAgree}
                  disabled={!agreed}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition ${
                    agreed
                      ? "bg-[#0A1D3A] text-white hover:bg-[#132d52] shadow-lg"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <FiCheckCircle size={16} />
                  I Agree & Continue to Login
                </button>
              </div>

              {/* Note */}
              <p className="text-center text-[11px] text-gray-400 mt-4">
                This agreement is required only for users. Photographers/Admins are exempt from this policy.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;

