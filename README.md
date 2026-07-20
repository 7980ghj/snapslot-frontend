
# 📸 SnapSlot – Photography Session Booking System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for booking photography sessions with real-time slot management, conflict prevention, and role-based access control.

##  Live Demo

| Platform | URL |
|----------|-----|
| **Frontend** | [https://snapslot-frontend.vercel.app](https://snapslot-frontend.vercel.app) |
| **Backend API** | [https://snapslot-backend.onrender.com](https://snapslot-backend.onrender.com) |

> ⚠️ Note: Backend is hosted on Render free tier. First request may take 30-50 seconds to wake up.

---

##  Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [User Roles & Permissions](#user-roles--permissions)
- [Booking Rules & Conflict Prevention](#booking-rules--conflict-prevention)
- [Screenshots](#screenshots)
- [Deployment](#deployment)

---

##  Features

### For Customers (Users)
- ✅ User registration with consultation agreement acceptance
- ✅ Secure login with JWT authentication
- ✅ Browse 10 photography packages with pricing
- ✅ View real-time available time slots
- ✅ Book photography sessions
- ✅ View and manage personal bookings
- ✅ Cancel appointments

### For Admin (Photographer)
- ✅ Admin dashboard with session statistics
- ✅ Manage weekly availability (day, time, slot duration)
- ✅ View all customer bookings
- ✅ Confirm / Complete / Cancel appointments
- ✅ Status workflow management
- ✅ Filter bookings by date, status, and search

### System Features
- ✅ **Conflict Prevention** – Double booking prevention on same slot
- ✅ **Dynamic Slot Generation** – Auto-generate slots based on availability
- ✅ **Status Transitions** – Pending → Confirmed → Completed (with rules)
- ✅ **Slot Release on Cancellation** – Cancelled slots become available again
- ✅ **Role-Based Access Control** – Separate admin and user permissions
- ✅ **Responsive Design** – Works on desktop, tablet, and mobile
- ✅ **Professional UI** – Navy blue + Gold photography theme

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js, Vite, Tailwind CSS, React Router v6 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Authentication** | JWT (JSON Web Tokens), bcryptjs |
| **Deployment** | Vercel (Frontend), Render (Backend), MongoDB Atlas |
| **Icons** | React Icons (Fi, Fa, Gi, Md, Tb) |
| **Notifications** | React Hot Toast |
| **HTTP Client** | Axios |

---

##  Project Structure

```
snapslot/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── availabilityController.js
│   │   ├── appointmentController.js
│   │   └── slotController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Availability.js
│   │   └── Appointment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── availabilityRoutes.js
│   │   ├── appointmentRoutes.js
│   │   └── slotRoutes.js
│   ├── .env
│   ├── server.js
│   ├── package.json
│   └── Procfile
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       └── Navbar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── BookSession.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── ManageAvailability.jsx
│   │   │       └── ManageBookings.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.production
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

##  Installation & Setup

### Prerequisites
- Node.js v18+ installed
- MongoDB installed locally (or MongoDB Atlas account)
- Git installed

### 1. Clone the Repository

```bash
git clone https://github.com/7980ghj/snapslot-backend.git
git clone https://github.com/7980ghj/snapslot-frontend.git
```

### 2. Backend Setup

```bash
cd snapslot-backend
npm install
```

Create `.env` file in backend root:

```env
MONGO_URI=mongodb://localhost:27017/snapslot
JWT_SECRET=snapslot_secret_key_2026
JWT_EXPIRE=7d
PORT=5000
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd snapslot-frontend
npm install
```

Create `.env` file in frontend root:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

### 4. Open Application

```
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

---

##  Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/snapslot` |
| `JWT_SECRET` | Secret key for JWT tokens | `snapslot_secret_key_2026` |
| `JWT_EXPIRE` | Token expiration time | `7d` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `production` |

### Frontend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

##  API Documentation

### Authentication Routes

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user/admin | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user profile | ✅ |

### Availability Routes (Admin Only)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/availability` | Add availability | ✅ Admin |
| GET | `/api/availability` | Get all availability | ✅ Admin |
| PUT | `/api/availability/:id` | Update availability | ✅ Admin |
| DELETE | `/api/availability/:id` | Delete availability | ✅ Admin |

### Slot Routes

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/slots?date=YYYY-MM-DD` | Get available slots for a date | ✅ |

### Appointment Routes

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/appointments` | Book an appointment | ✅ User |
| GET | `/api/appointments/my` | Get user's appointments | ✅ User |
| GET | `/api/appointments` | Get all appointments | ✅ Admin |
| PATCH | `/api/appointments/:id/status` | Update appointment status | ✅ Admin |
| PATCH | `/api/appointments/:id/cancel` | Cancel appointment | ✅ User |

### Request/Response Examples

**Register User:**

```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user",
  "phone": "9876543210"
}
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "64a...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Book Appointment:**

```json
POST /api/appointments
Headers: { "Authorization": "Bearer <token>" }
{
  "providerId": "admin_user_id",
  "appointmentDate": "2026-07-20",
  "startTime": "09:00",
  "endTime": "09:30",
  "package": "Wedding Shoot"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Appointment booked successfully",
  "data": {
    "_id": "64b...",
    "userId": "64a...",
    "providerId": "64a...",
    "appointmentDate": "2026-07-20T00:00:00.000Z",
    "startTime": "09:00",
    "endTime": "09:30",
    "package": "Wedding Shoot",
    "status": "Pending"
  }
}
```

**Double Booking Prevention:**

```json
{
  "success": false,
  "message": "This time slot is already booked. Please choose another slot."
}
```

---

##  User Roles & Permissions

| Feature | User | Admin |
|---------|------|-------|
| View Home Page | ✅ | ✅ |
| Register/Login | ✅ | ✅ |
| Book Sessions | ✅ | ✅ |
| View Own Bookings | ✅ | ✅ |
| Cancel Own Booking | ✅ | ✅ |
| View All Bookings | ❌ | ✅ |
| Confirm Appointments | ❌ | ✅ |
| Complete Appointments | ❌ | ✅ |
| Manage Availability | ❌ | ✅ |
| Dashboard Statistics | ❌ | ✅ |

---

##  Booking Rules & Conflict Prevention

### 7 Core Rules Implemented:

| # | Rule | Implementation |
|---|------|---------------|
| 1 | Admin sets weekly availability | Availability model with day, startTime, endTime, slotDuration |
| 2 | Slots auto-generated from availability | Dynamic calculation based on date's day-of-week |
| 3 | Only future available slots shown | Filter by date ≥ today and check against booked slots |
| 4 | One booking per slot (no double booking) | Check existing appointments before creating new one |
| 5 | Status transitions enforced | Pending → Confirmed → Completed (one-way flow) |
| 6 | Users can only cancel own bookings | Middleware checks userId matches token |
| 7 | Cancelled slots released back | Cancelled appointments don't block slot availability |

### Status Transition Rules:

```
Pending    → Confirmed  ✅ (Admin only)
Pending    → Cancelled  ✅ (User or Admin)
Confirmed  → Completed  ✅ (Admin only)
Confirmed  → Cancelled  ✅ (Admin only)
Completed  → Any        ❌ (Final state)
Cancelled  → Any        ❌ (Final state)
```

---

##  Photography Packages

| # | Package | Starting Price |
|---|---------|---------------|
| 1 | Wedding Shoot | $499 |
| 2 | Pre-Wedding Shoot | $399 |
| 3 | Birthday Shoot | $199 |
| 4 | Baby Shoot | $149 |
| 5 | Family Shoot | $249 |
| 6 | Graduation Shoot | $179 |
| 7 | Product Photography | $199 |
| 8 | Corporate Photography | $299 |
| 9 | Engagement Shoot | $349 |
| 10 | Baby Shower Shoot | $199 |

---

##  Screenshots

### 1. Home Page (Public)
Present in Screenshot Folder

### 2. Registration Page
Present in Screenshot Folder

### 3. Login Page
Present in Screenshot Folder

### 4. Book Session (Package Selection)
Present in Screenshot Folder

### 5. Available Slots
Present in Screenshot Folder

### 6. My Bookings (User)
Present in Screenshot Folder

### 7. Admin Dashboard
Present in Screenshot Folder

### 8. Manage Availability (Admin)
Present in Screenshot Folder

### 9. Admin Bookings Management
Present in Screenshot Folder

### 10. Mobile Responsive View
Present in Screenshot Folder

---

## Deployment

### Backend – Render

1. Connect GitHub repo to Render
2. Set Build Command: `npm install`
3. Set Start Command: `node server.js`
4. Add environment variables (MONGO_URI, JWT_SECRET, JWT_EXPIRE, NODE_ENV)
5. Deploy ✅

### Frontend – Vercel

1. Connect GitHub repo to Vercel
2. Framework: Vite
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Add environment variable: `VITE_API_URL`
6. Deploy ✅

### Database – MongoDB Atlas

1. Create free M0 cluster
2. Whitelist IP: `0.0.0.0/0`
3. Create database user
4. Use connection string in backend env

---

##  Testing

### Backend API Testing (Thunder Client / Postman)

- All CRUD operations tested
- Authentication flow verified
- Conflict prevention validated
- Status transitions confirmed

### Frontend Testing

- Registration & Login flow
- Booking with slot selection
- Double booking prevention
- Admin status management
- Responsive design on mobile

---

##  Developer

| Field | Details |
|-------|---------|
| **Name** | Komal Revekar |
| **Program** | KumarInfotech – MERN Stack Internship |
| **Assignment** | Advanced – Appointment Slot Booking & Conflict Prevention |
| **Duration** | 5 Days Implementation |

---

## License

This project is developed as part of the KumarInfotech MERN Stack Internship Program.

---

##  Acknowledgments

- KumarInfotech for the internship opportunity
- MongoDB Atlas for free cloud database
- Render & Vercel for free hosting
- Unsplash for photography images
