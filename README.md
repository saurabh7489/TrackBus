# TrackBus 🚌

A real-time college bus tracking and management system that helps students track bus progress, drivers update trip stops, and administrators manage buses and drivers from a centralized dashboard.

## 🌐 Live Demo

- **Frontend:** [TrackBus](https://trackbus-1.onrender.com/)


## ✨ Features

### 👨‍🎓 Student
- Register and log in to a student account.
- Search for available buses.
- View bus routes and assigned stops.
- Track current bus progress in real time.
- Access personal profile.

### 🧑‍✈️ Driver
- Secure driver login.
- View assigned bus and route.
- Start and end trips.
- Update the current stop manually.
- Undo the last trip action.
- Real-time trip updates.

### 🛠️ Admin
- Admin dashboard with system overview.
- Add, edit, and manage buses.
- Assign drivers to buses.
- Manage driver accounts.
- Monitor trip activity.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Socket.IO Client

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Socket.IO

**Deployment**
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/saurabh7489/TrackBus.git
cd TrackBus
```

### 2. Frontend Setup

```bash
npm install
```

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

ADMIN_NAME=Your Admin Name
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_password
```

Start the backend:

```bash
npm run dev
```

### 4. Create the Initial Admin

After configuring the backend environment variables, run:

```bash
npm run seed:admin
```

This creates the initial administrator account.

## 📁 Project Structure

```text
TrackBus/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── src/
│   ├── Admin/
│   ├── Driver/
│   ├── Student/
│   ├── Pages/
│   ├── components/
│   ├── context/
│   ├── lib/
│   └── App.jsx
│
├── public/
├── package.json
└── README.md
```

## 🔐 Authentication & Roles

TrackBus uses JWT-based authentication and role-based access control.

- Students can register themselves.
- Driver accounts are created and managed by administrators.
- Admin accounts are initialized using the backend seed script.
- Users are redirected to their respective dashboards after login.
- Protected routes restrict access according to user roles.

## 🔄 Real-Time Tracking

TrackBus uses Socket.IO to broadcast trip updates.

Drivers manually update bus stops during a trip. Students and administrators receive live updates without needing to refresh the page.

**Note:** TrackBus currently uses manual stop updates, not GPS-based vehicle tracking.

## 🚀 Deployment

- Frontend is deployed on Vercel.
- Backend is deployed on Render.
- Database is hosted on MongoDB Atlas.

Configure the following environment variables in Vercel:

```env
VITE_API_URL=https://trackbus-vghk.onrender.com/api
VITE_SOCKET_URL=https://trackbus-vghk.onrender.com
```

Configure the backend environment variables in Render, including `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL` with your deployed frontend URL.

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT tokens protect authenticated API routes.
- Role-based authorization protects dashboards.
- Environment variables are used for sensitive configuration.
- `.env` files and credentials should never be committed to GitHub.

## 👨‍💻 Developer

**Saurabh Pandey**

- GitHub: [@saurabh7489](https://github.com/saurabh7489)

---

⭐ If you find this project useful, consider giving it a star!
