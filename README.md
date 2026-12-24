# 📚 Student Task Manager

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?logo=vercel&logoColor=white)

A modern **Full Stack MERN Student Task Manager** built using **React, Node.js, Express.js and MongoDB Atlas**.

The application allows students to securely manage their daily tasks with authentication, dashboard analytics, task filtering, profile management and responsive UI.

---

# 🚀 Live Demo

### Frontend

**https://student-task-manager-two-red.vercel.app**

### Backend API

**https://student-task-manager-backend-pnq9.onrender.com**

---

# 📖 Project Description

Student Task Manager is a productivity application developed using the MERN stack. It enables students to organize and manage academic or personal tasks securely through a modern web interface.

Every authenticated user has their own isolated task collection, ensuring complete data privacy. The application includes JWT-based authentication, dashboard analytics, task filtering, CRUD operations and profile management.

---

# ✨ Features

| Feature | Status |
|----------|--------|
| User Registration | ✅ |
| User Login | ✅ |
| JWT Authentication | ✅ |
| Protected Routes | ✅ |
| Multi-user Task Ownership | ✅ |
| Create Task | ✅ |
| Update Task | ✅ |
| Delete Task | ✅ |
| Complete Task | ✅ |
| Task Search | ✅ |
| Task Filtering | ✅ |
| Dashboard Analytics | ✅ |
| Profile Page | ✅ |
| Responsive Design | ✅ |

---

# 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt |
| API | REST API |
| Deployment | Vercel, Render |
| Version Control | Git & GitHub |

---

# 📂 Folder Structure

```text
student-task-manager/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
├── README.md
├── CODEZERO.md
└── .gitignore
```

---

# 🔐 Authentication

The application uses **JWT (JSON Web Tokens)** for authentication.

Features include:

- Secure user registration
- Secure login
- Password hashing using bcrypt
- Protected API routes
- Persistent login sessions
- Logout functionality

---

# 📋 Task Management

Each authenticated user has a separate task workspace.

Supported operations include:

- Create Tasks
- Update Tasks
- Delete Tasks
- Mark Tasks as Completed
- Set Due Dates
- Set Priority
- Search Tasks
- Filter by Status
- Filter by Priority

---

# 📊 Dashboard

The dashboard provides:

- Total Tasks
- Completed Tasks
- Pending Tasks
- Completion Statistics
- Task Charts
- Upcoming Tasks
- Quick Summary

---

# 👤 User Profile

The profile section allows users to:

- View account information
- View profile details
- View task statistics
- Manage personal profile information

---

# 🌐 REST API

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Tasks

```
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id
```

### User

```
GET /api/users/profile
PUT /api/users/profile
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/manasviajiwale-bit/student-task-manager.git
```

```bash
cd student-task-manager
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_SECRET_KEY

JWT_EXPIRES_IN=7d
```

Run the backend:

```bash
npm start
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

---

# 🚀 Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

---

# 📷 Screenshots

## Login

![Login](./screenshots/Login.png.png)

---

## Register

![Register](./screenshots/Register.png.png)

---

## Dashboard

![Dashboard](./screenshots/Dashboard.png.png)

---

## Create Task

![Create Task](./screenshots/Create_task.png.png)

---

## Task Management

![Task Management](./screenshots/Task_management.png.png)

---

## Task Filter

![Task Filter](./screenshots/Task_filter.png.png)

---

## Task Status Filter

![Task Status Filter](./screenshots/Task_status_filter.png.png)

---

## Profile

![Profile](./screenshots/Profile.png.png)

---

# 🧪 Testing

The following workflows were tested:

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Create Task
- Edit Task
- Delete Task
- Task Completion
- Dashboard Statistics
- Profile Access
- API Integration
- MongoDB Operations

---

# 🤖 AI Development Experience

This project was developed with assistance from the **Code0 VS Code Extension** as an AI-assisted development tool.

Code0 was used for planning, reviewing architecture, backend implementation guidance, debugging deployment issues and improving documentation.

All generated suggestions were manually reviewed, tested and verified before integration.

For detailed information, see:

➡️ **CODEZERO.md**

---

# 💡 Code0 Usage Summary

During development, Code0 assisted with:

- Project architecture planning
- Backend authentication implementation
- REST API review
- MongoDB Atlas integration
- Deployment troubleshooting
- Frontend API integration
- Documentation improvements

---

# ⚠ Known Limitations

- Password reset functionality is not implemented.
- Email verification is not implemented.
- No real-time notifications.
- Profile image upload is not supported.
- Free Render instances may take a few seconds to wake up after inactivity.

---

# 🚀 Future Improvements

Potential future enhancements include:

- Email Verification
- Password Reset
- Calendar View
- Push Notifications
- Task Sharing
- Google Authentication
- File Attachments
- Drag & Drop Task Management
- Dark Mode Enhancements

---

# 👨‍💻 Developer

**Manasvi Ajiwale**

Software Developer | MERN Stack Developer

GitHub:

https://github.com/manasviajiwale-bit

---

# 📄 Repository

GitHub Repository:

https://github.com/manasviajiwale-bit/student-task-manager

---

## ⭐ If you like this project, consider giving it a star on GitHub.