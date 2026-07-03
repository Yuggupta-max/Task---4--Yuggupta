# SkillForge - Full Stack Student Career & Portfolio Platform

SkillForge is a full-stack web application that helps students build professional portfolios, manage projects, track skills, explore internships, and receive AI-inspired career recommendations.

This project was developed as **Task 3 - Database Integration**, where the existing frontend and REST API were integrated with **MongoDB Atlas** using **Mongoose** for persistent cloud data storage.

---

# Features

- Student Portfolio Management
- Project CRUD Operations
- Skill Tracking
- Internship Management
- AI-Inspired Career Recommendations
- RESTful API
- MongoDB Atlas Integration
- Responsive UI
- Dark/Light Theme
- Form Validation

---

# Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

---

# Project Structure

```
Task---3--Yuggupta/
│
├── assets/
├── css/
├── js/
├── middleware/
├── models/
├── routes/
├── utils/
├── config/
│   └── db.js
├── data/
├── index.html
├── server.js
├── package.json
├── .env.example
└── README.md
```

---

# Clone Repository

```bash
git clone https://github.com/<your-username>/Task---3--Yuggupta.git

cd Task---3--Yuggupta
```

---

# Install Dependencies

```bash
npm install
```

---

# MongoDB Atlas Setup

1. Create a free MongoDB Atlas account.
2. Create an M0 Cluster.
3. Create a Database User.
4. Allow Network Access (`0.0.0.0/0` for development).
5. Copy the MongoDB Connection String.
6. Replace `<password>` with your database password.

Example:

```text
mongodb+srv://username:password@cluster.mongodb.net/skillforge?retryWrites=true&w=majority
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

MONGODB_URI=your_mongodb_atlas_connection_string
```

Example

```env
PORT=3000

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillforge?retryWrites=true&w=majority
```

---

# Seed the Database (Optional)

Populate MongoDB with sample data.

```bash
node utils/seedData.js -i
```

Delete all data

```bash
node utils/seedData.js -d
```

---

# Run the Backend

```bash
npm start
```

or

```bash
npm run dev
```

Backend URL

```
http://localhost:3000
```

---

# Run the Frontend

Open another terminal.

Run a local server:

```bash
npx live-server
```

or

```bash
npx http-server .
```

Frontend URL

```
http://127.0.0.1:8080
```

or the URL displayed in your terminal.

The frontend automatically communicates with the backend running on:

```
http://localhost:3000
```

---

# Running the Complete Application

### Terminal 1 (Backend)

```bash
git clone https://github.com/<your-username>/Task---3--Yuggupta.git

cd Task---3--Yuggupta

npm install

npm start
```

Backend

```
http://localhost:3000
```

---

### Terminal 2 (Frontend)

```bash
cd Task---3--Yuggupta

npx live-server
```

Frontend

```
http://127.0.0.1:8080
```

---

# API Endpoints

## Users

- GET `/api/users`
- GET `/api/users/:id`
- POST `/api/users`
- PUT `/api/users/:id`
- DELETE `/api/users/:id`

## Projects

- GET `/api/projects`
- GET `/api/projects/:id`
- POST `/api/projects`
- PUT `/api/projects/:id`
- DELETE `/api/projects/:id`

## Skills

- GET `/api/skills`
- GET `/api/skills/:id`
- POST `/api/skills`
- PUT `/api/skills/:id`
- DELETE `/api/skills/:id`

## Internships

- GET `/api/internships`
- GET `/api/internships/:id`
- POST `/api/internships`
- PUT `/api/internships/:id`
- DELETE `/api/internships/:id`

## AI Recommendations

- GET `/api/recommendations`

---

# Database Models

The application uses MongoDB collections for:

- Users
- Projects
- Skills
- Internships

Each collection is managed using Mongoose schemas and supports full CRUD operations.

---

# API Response Format

Success

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

Error

```json
{
  "success": false,
  "message": "Validation failed"
}
```

---

# Browser Support

- Chrome
- Firefox
- Microsoft Edge
- Safari

---

# Author

**Yug Gupta**

Task 3 - Full Stack SkillForge with MongoDB Atlas Integration

---

## Project Summary

SkillForge is a full-stack student career and portfolio platform where users can create and manage projects, track skills, explore internships, and receive AI-inspired recommendations. The application uses a responsive frontend built with HTML, CSS, and JavaScript, an Express.js REST API, and MongoDB Atlas for persistent cloud-based data storage.
