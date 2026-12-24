# 📚 Student Task Manager

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-blueviolet)
![License](https://img.shields.io/badge/License-MIT-yellow)

A full-stack MERN application that helps students organize, track, and manage their daily tasks efficiently.

The application provides secure user authentication, task management, dashboard analytics, and profile management while following a clean and scalable architecture.

---

# 🚀 Live Demo

## Frontend

https://student-task-manager-two-red.vercel.app

## Backend

https://student-task-manager-backend-pnq9.onrender.com

---

# ✨ Features

## Authentication

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Session Persistence
- Logout

---

## Task Management

- Create Tasks
- Edit Tasks
- Delete Tasks
- Mark Tasks Complete
- Task Priorities
- Due Dates
- Search Tasks
- Filter Tasks

---

## Dashboard

- Total Tasks
- Pending Tasks
- Completed Tasks
- Dashboard Statistics
- Task Charts
- Upcoming Tasks

---

## User Profile

- Profile Information
- Personalized Dashboard
- Multi-user Support

---

# 🛠️ Technology Stack

## Frontend

- React.js
- Vite
- Axios
- React Router
- Tailwind CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Deployment

- Vercel
- Render
- MongoDB Atlas

---

## 📂 Folder Structure

```
student-task-manager/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/manasviajiwale-bit/student-task-manager.git
```

```
cd student-task-manager
```

---

## Backend

```
cd backend
npm install
```

Create a `.env` file

```
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_SECRET

JWT_EXPIRES_IN=7d
```

Start backend

```
npm start
```

---

## Frontend

```
cd frontend
npm install
```

Create

```
.env
```

```
VITE_API_URL=http://localhost:5000/api
```

Run

```
npm run dev
```

---

# 🌐 Deployment

## Frontend

Vercel

## Backend

Render

## Database

MongoDB Atlas

---

# 📷 Screenshots

## 📸 Screenshots

### Login Page

![Login](./screenshots/Login.png.png)

---

### Register Page

![Register](./screenshots/Register.png.png)

---

### Dashboard

![Dashboard](./screenshots/Dashboard.png.png)

---

### Create Task

![Create Task](./screenshots/Create_task.png.png)

---

### Task Management

![Task Management](./screenshots/Task_management.png.png)

---

### Task Filter

![Task Filter](./screenshots/Task_filter.png.png)

---

### Task Status Filter

![Task Status Filter](./screenshots/Task_status_filter.png.png)

---

### Profile

![Profile](./screenshots/Profile.png.png)

Example:

- Login Page
- Register Page
- Dashboard
- Task Management
- Charts
- Profile Page

---

# 🤖 AI Development Experience (Code0)

During development I used the Code0 VS Code Extension as an AI development assistant.

The generated code was reviewed, tested and modified wherever necessary before integrating it into the project.

## 🤖 Code0 Usage

The following activities were completed with the help of Code0 during development:

1. Generated the initial backend project structure and Express server setup.

2. Assisted in creating authentication APIs using JWT and MongoDB.

3. Helped implement CRUD operations for task management.

4. Assisted in debugging deployment issues on Render and Vercel.

5. Helped improve API integration and frontend error handling.

---

## Code0 Tasks

### 1. JWT Authentication

Used Code0 to generate authentication routes and JWT implementation.

Verified:
- Token generation
- Password hashing
- Login flow

Outcome:
Successfully implemented secure authentication.

---

### 2. Task CRUD APIs

Used Code0 to create CRUD endpoints.

Verified:
- API responses
- MongoDB operations
- Error handling

Outcome:
Implemented complete task management.

---

### 3. Dashboard Components

Used Code0 to scaffold dashboard UI.

Verified:
- React state
- API integration
- Component rendering

Outcome:
Interactive dashboard created successfully.

---

### 4. Database Integration

Used Code0 for MongoDB schema and Mongoose integration.

Verified:
- Data validation
- CRUD operations
- Model relationships

Outcome:
Stable backend with Atlas deployment.

---

### 5. Debugging

Used Code0 to identify routing and deployment issues.

Verified:
- Backend logs
- API responses
- Deployment configuration

Outcome:
Successfully deployed on Render and Vercel.

---

# 🧪 Testing

Tested:

- User Registration
- User Login
- JWT Authentication
- Create Task
- Update Task
- Delete Task
- Complete Task
- Dashboard Statistics
- Protected Routes

---

## ⚠ Known Limitations

- No password reset functionality.
- No email verification after registration.
- Free Render instances may take a few seconds to wake up after inactivity.
- No task sharing or collaboration between users.
- Profile image upload is not supported.

---

# 👨‍💻 Author

Manasvi Ajiwale
 
