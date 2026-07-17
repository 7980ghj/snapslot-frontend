
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  FiCamera,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiAlertTriangle,
  FiFileText,
  FiCheckCircle,
} from "react-icons/fi";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showAgreement, setShowAgreement] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [pendingLogin, setPendingLogin] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await loginUser(formData);
      const responseData = res.data.data || res.data;

      // Extract user and token
      const token = responseData.token;
      const user = responseData.user || {
        _id: responseData._id,
        name: responseData.name,
        email: responseData.email,
        role: responseData.role,
        phone: responseData.phone,
      };

      if (!token) {
        toast.error("Login failed - no token received");
        setLoading(false);
        return;
      }

      // If user role and hasn't agreed to consultation
      if (user.role === "user") {
        const hasAgreed = localStorage.getItem("consultationAgreed");
        if (!hasAgreed) {
          setPendingLogin({ user, token });
          setShowAgreement(true);
          setLoading(false);
          return;
        }
      }

      // Proceed with login
      login(user, token);
      toast.success("Login successful!");

      if (user.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/book-session");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleAgreeAndLogin = () => {
    if (!agreed) {
      toast.error("Please check the agreement checkbox to proceed");
      return;
    }

    // Store agreement
    localStorage.setItem("consultationAgreed", "true");

    // Complete the login
    if (pendingLogin) {
      login(pendingLogin.user, pendingLogin.token);
      toast.success("Agreement accepted! Login successful!");

      if (pendingLogin.user.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/book-session");
      }
    }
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

      {/* Login Form */}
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
            Welcome Back!
          </h2>
          <p className="text-gray-500 text-sm mt-1">Login to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              "Login"
            )}
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Don't have an account?{" "}
          <Link to="/register" className="text-[#D4AF37] font-semibold hover:underline">
            Register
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
                  <p className="text-gray-300 text-xs">Accept to continue login</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              {/* Warning */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5 flex items-start gap-3">
                <FiAlertTriangle className="text-amber-600 text-lg flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-800 font-semibold text-sm">Cancellation Policy</p>
                  <p className="text-amber-700 text-xs mt-1">
                    You must accept this agreement to use SnapSlot services.
                  </p>
                </div>
              </div>

              {/* Agreement Content */}
              <div className="bg-gray-50 rounded-xl p-5 mb-5 border border-gray-200">
                <h4 className="font-bold text-[#0A1D3A] text-sm mb-3 flex items-center gap-2">
                  <FiCamera className="text-[#D4AF37]" /> SnapSlot — Booking Terms
                </h4>

                <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">1</span>
                    <p>
                      Once you book a session, the time slot is <strong>exclusively reserved</strong> for you.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">2</span>
                    <p>
                      If you cancel before confirmation, a <strong className="text-red-600">₹1,000 cancellation fee</strong> will be charged.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">3</span>
                    <p>
                      No-show without prior notice will result in <strong>full session fee</strong> being charged.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">4</span>
                    <p>
                      Admin-initiated cancellations are <strong>free of charge</strong> with full refund.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">5</span>
                    <p>
                      Rescheduling is allowed <strong>free of charge</strong> subject to slot availability.
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="w-5 h-5 bg-[#0A1D3A] text-white rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">6</span>
                    <p>
                      This agreement remains valid for <strong>all future bookings</strong> made through your account.
                    </p>
                  </div>
                </div>
              </div>

              {/* Fee Box */}
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-5 text-center">
                <p className="text-red-700 font-bold text-lg">₹1,000</p>
                <p className="text-red-600 text-xs font-medium mt-1">Cancellation fee for appointments cancelled before confirmation</p>
              </div>

              {/* Checkbox */}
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
                    agreed ? "bg-green-500" : "border-2 border-gray-300 bg-white"
                  }`}
                >
                  {agreed && <FiCheckCircle className="text-white text-xs" />}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  I have read and agree to the <strong>Consultation Agreement</strong> and <strong>Cancellation Policy</strong>. I understand that a fee of <strong className="text-red-600">₹1,000</strong> will be charged if I cancel my appointment before it is confirmed.
                </p>
              </div>

              {/* Button */}
              <button
                onClick={handleAgreeAndLogin}
                disabled={!agreed}
                className={`w-full mt-5 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition ${
                  agreed
                    ? "bg-[#0A1D3A] text-white hover:bg-[#132d52] shadow-lg"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <FiCheckCircle size={16} />
                I Agree & Login
              </button>

              <p className="text-center text-[11px] text-gray-400 mt-4">
                This policy applies to users only. Admins/Photographers are exempt.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;

