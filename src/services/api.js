
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

// Attach token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);
export const getMe = () => API.get("/auth/me");
export const getProviders = () => API.get("/auth/providers");

// Availability APIs
export const createAvailability = (data) => API.post("/availability", data);
export const getMyAvailabilities = () => API.get("/availability");
export const getProviderAvailability = (providerId) => API.get(`/availability/${providerId}`);
export const updateAvailability = (id, data) => API.put(`/availability/${id}`, data);
export const deleteAvailability = (id) => API.delete(`/availability/${id}`);

// Slot APIs
export const getAvailableSlots = (providerId, date) => API.get(`/slots/${providerId}?date=${date}`);

// Appointment/Booking APIs
export const createAppointment = (data) => API.post("/appointments", data);
export const getMyAppointments = () => API.get("/appointments/my");
export const getAllAppointments = (params) => API.get("/appointments", { params });
export const updateAppointmentStatus = (id, status) =>
  API.put(`/appointments/${id}/status`, { status });
export const cancelAppointment = (id) => API.put(`/appointments/${id}/cancel`);

export default API;

