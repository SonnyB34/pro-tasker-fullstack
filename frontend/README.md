# Pro - Tasker

A full-stack project management app built with the MERN stack (MongoDB, Express, React, Node.js). Users can create an account, log in, create projects, and manage tasks inside each project. Every user can only see and change the data they own.

## Live Demo

- **Frontend:** https://pro-tasker-fullstack-1.onrender.com
- **Backend API:** https://pro-tasker-fullstack.onrender.com

> The backend runs on Render's free tier, so the first request after a period of inactivity can take about 50 seconds while the server wakes up.

## Features

- **User management:** register, log in, and log out with JWT-based authentication
- **Project management:** create, view, update, and delete your own projects
- **Task management:** create, view, update (including status), and delete tasks inside a project you own
- **Task statuses:** To Do, In Progress, Done
- **Ownership-based authorization:** users can only access their own projects and tasks
- **Secure passwords:** hased with bcrypt in a pre-save hook before being stored
- **Loading and error states** for all API requests
- **Responsive design** for desktop, tablet, and mobile

## Tech Stack

**Backend:** Node.js, Express, MongoDB (Atlas), Mongoose, JSON Web Tokens, bcrypt, dotenv, cors

**Frontend:** React (Vite), React Router, Context API, Fetch API

**Deployment:** Render (Web Service for the backend, Static Site for the frontend), MongoDB Atlas

## Project Structure

```
pro-tasker-fullstack/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # Request logic (auth, projects, tasks)
│   ├── middleware/      # Auth (protect, ownership check) and error handler
│   ├── models/          # Mongoose schemas (User, Project, Task)
│   ├── routes/          # Route definitions
│   ├── server.js        # App entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/         # Fetch helper that attaches the JWT
│   │   ├── components/  # Navbar, ProtectedRoute, ErrorMessage
│   │   ├── context/     # AuthContext (global auth state)
│   │   ├── pages/       # Login, Register, Dashboard, ProjectDetail
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Running the Project Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account with a cluster and a database user
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a file named ` .env` inside the `backend` folder:

```

PORT=3000
MONGO_URI=your_mongodb_atlas_connection_string/protaskerDB
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a file named `.env` inside the `frontend` folder:

```
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the address Vite prints (usually http://localhost:5173) in your browser.

> After editing either `.env` file, stop and restart that server so the change is picked up.

## API Endpoints

All endpoints return JSON. Routes marked **Protected** require this header:

```
Authorization: Bearer <your JWT>
```

### Users

| Method | Endpoint              | Description                                                                          | Protected |
| ------ | --------------------- | ------------------------------------------------------------------------------------ | --------- |
| POST   | `/api/users/register` | Create a new account. Body: `name`, `email`, `password`. Returns a JWT and the user. | No        |
| POST   | `/api/users/login`    | Log in. Body: `email`, `password`. Returns a JWT and the user.                       | No        |
| GET    | `/api/users/me`       | Get the currently logged-in user.                                                    | Yes       |

### Projects

| Method | Endpoint                   | Description                                         | Protected |
| ------ | -------------------------- | --------------------------------------------------- | --------- |
| GET    | `/api/projects`            | Get all projects owned by the logged-in user.       | Yes       |
| POST   | `/api/projects`            | Create a project. Body: `name`, `description`.      | Yes       |
| GET    | `/api/projects/:projectId` | Get a single project. Owner only.                   | Yes       |
| PUT    | `/api/projects/:projectId` | Update a project's name or description. Owner only. | Yes       |
| DELETE | `/api/projects/:projectId` | Delete a project and all of its tasks. Owner only.  | Yes       |

### Tasks

Tasks are nested under projects. Every task route verifies that the logged-in user owns the parent project.

| Method | Endpoint                                 | Description                                            | Protected |
| ------ | ---------------------------------------- | ------------------------------------------------------ | --------- |
| GET    | `/api/projects/:projectId/tasks`         | Get all tasks in a project.                            | Yes       |
| POST   | `/api/projects/:projectId/tasks`         | Create a task. Body: `title`, `description`, `status`. | Yes       |
| PUT    | `/api/projects/:projectId/tasks/:taskId` | Update a task's title, description, or status.         | Yes       |
| DELETE | `/api/projects/:projectId/tasks/:taskId` | Delete a task.                                         | Yes       |

`status` must be one of: `To Do`, `In Progress`, `Done` (defaults to `To Do`).

### Response status codes

| Code | Meaning                                                                 |
| ---- | ----------------------------------------------------------------------- |
| 200  | Success                                                                 |
| 201  | Resource created                                                        |
| 400  | Bad request (missing fields, validation failed, or wrong login details) |
| 401  | Not logged in, or the token is missing, invalid, or expired             |
| 403  | Logged in, but you do not own this project                              |
| 404  | Resource not found                                                      |
| 500  | Server error                                                            |

## Security Notes

- Passwords are hashed with bcrypt before being stored and are never returned by the API.
- JWTs are signed with a secret kept in environment variables and expire after 7 days.
- Ownership is checked on the server for every project and task request. The owner is always taken from the verified token, never from the request body.
- Secrets live in `.env` files, which are listed in `.gitignore`.

## Deployment

- **Backend:** Render Web Service (root directory `backend`, build command `npm install`, start command `npm start`) connected to MongoDB Atlas.
- **Frontend:** Render Static Site (root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`) with a rewrite rule `/*` to `/index.html` so React Router works on page refresh.
- The frontend's `VITE_API_URL` points to the deployed backend, and the backend's `CLIENT_URL` points to the deployed frontend.

## Author

Sonny Brown
