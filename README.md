# SkillForge Full Stack - Frontend & Backend Integration

SkillForge is a full-stack student career and portfolio platform that demonstrates seamless integration between a responsive frontend, RESTful backend APIs, and a MongoDB Atlas database.

This project fulfills **Task 4: Frontend & Backend Integration** by connecting the frontend with backend APIs, performing CRUD operations, and displaying dynamic data fetched from MongoDB.

---

## Features

- Responsive frontend built using HTML, CSS, and JavaScript
- RESTful API built with Node.js and Express.js
- MongoDB Atlas database integration using Mongoose
- Complete CRUD operations for:
  - Users
  - Projects
  - Skills
  - Internships
- Dynamic frontend that communicates with backend APIs
- Input validation and error handling
- Persistent data storage using MongoDB

---

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

---

## Project Structure

```
Task---4--Yuggupta/
│
├── assets/
├── config/
│   └── db.js
├── css/
├── data/
├── js/
├── middleware/
├── models/
├── routes/
├── utils/
├── index.html
├── server.js
├── package.json
├── .env.example
└── README.md
```

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Yuggupta-max/Task---4--Yuggupta.git

cd Task---4--Yuggupta
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

Copy the contents of `.env.example` and replace the MongoDB connection string.

Example:

```env
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
```

---

### 4. Start the Backend

```bash
npm start
```

Backend runs at

```
http://localhost:3000
```

---

### 5. Run the Frontend

Open another terminal.

Install Live Server (if not already installed):

```bash
npm install -g live-server
```

Run:

```bash
npx live-server
```

Open the generated URL in your browser (usually):

```
http://127.0.0.1:8080
```

The frontend automatically communicates with the backend APIs.

---

## API Endpoints

### Users

- GET `/api/users`
- GET `/api/users/:id`
- POST `/api/users`
- PUT `/api/users/:id`
- DELETE `/api/users/:id`

### Projects

- GET `/api/projects`
- POST `/api/projects`
- PUT `/api/projects/:id`
- DELETE `/api/projects/:id`

### Skills

- GET `/api/skills`
- POST `/api/skills`
- PUT `/api/skills/:id`
- DELETE `/api/skills/:id`

### Internships

- GET `/api/internships`
- POST `/api/internships`
- PUT `/api/internships/:id`
- DELETE `/api/internships/:id`

---

## Frontend & Backend Integration

The frontend communicates with the Express backend using JavaScript Fetch API.

Flow:

```
Frontend
      │
      ▼
Fetch API Requests
      │
      ▼
Express REST APIs
      │
      ▼
MongoDB Atlas
      │
      ▼
JSON Response
      │
      ▼
Frontend Updates UI
```

---

## Database

MongoDB Atlas stores all application data.

Collections include:

- Users
- Projects
- Skills
- Internships

All CRUD operations are performed through the backend APIs using Mongoose.

---

## How to Test

1. Start MongoDB connection.
2. Run the backend using:

```bash
npm start
```

3. Run the frontend:

```bash
npx live-server
```

4. Add/Edit/Delete Projects or Skills.

5. Refresh the page.

Data remains available because it is stored in MongoDB Atlas instead of local storage.

---

## Task 4 Objectives Achieved

- Frontend connected with backend APIs
- Dynamic data rendering
- RESTful CRUD operations
- MongoDB Atlas integration
- Persistent database storage
- API response handling
- Error handling and validation

---

## Author

**Yug Gupta**

GitHub:
https://github.com/Yuggupta-max

Project Repository:
https://github.com/Yuggupta-max/Task---4--Yuggupta
## Project Summary

SkillForge is a full-stack student career and portfolio platform where users can create and manage projects, track skills, explore internships, and receive AI-inspired recommendations. The application uses a responsive frontend built with HTML, CSS, and JavaScript, an Express.js REST API, and MongoDB Atlas for persistent cloud-based data storage.
