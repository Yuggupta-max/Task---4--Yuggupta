# SkillForge Full Stack - Database Integration

This project is a REST API with a fully integrated frontend. It satisfies **Project 3: Database Integration** by replacing JSON file storage with MongoDB and Mongoose.

## Project Overview
SkillForge is an AI-powered student career & portfolio platform. It features a responsive UI, complete CRUD operations, and MongoDB backend storage.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose)

## Folder Structure
```
├── config/
│   └── db.js            # MongoDB connection
├── controllers/         # (Merged with routes for simplicity)
├── data/                # Legacy JSON files (deprecated)
├── middleware/          # Validation and error handling
├── models/              # Mongoose schemas
├── routes/              # Express API endpoints
├── utils/               # Seed data scripts
├── .env                 # Environment variables
├── server.js            # Express application entry
└── ...frontend files (css, js, HTML)
```

## MongoDB Atlas Setup
1. Create a free MongoDB Atlas account.
2. Create a free M0 cluster.
3. Create a database user.
4. Add an IP address (`0.0.0.0/0` for development).
5. Copy the connection string.
6. Replace `<password>` with the database user's password.
7. Create a `.env` file (you can copy from `.env.example`).
8. Run the following commands:
   ```bash
   npm install
   node utils/seedData.js -i
   npm start
   ```

## Environment Variables
Create a `.env` file in the root directory (or rename `.env.example` to `.env`):
```
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
```

## Running the Application

### Seed Data
To populate the database with sample records (this is done automatically if you followed the setup above):
```bash
node utils/seedData.js -i
```
To delete all data:
```bash
node utils/seedData.js -d
```

### Running Backend (Development)
```bash
npm run dev
```
Or for production/standard run:
```bash
npm start
```

### Running Frontend
Use an extension like Live Server, or simply open `index.html` in your browser. The frontend interacts directly with the API running on `localhost:3000`.

## Database Schema
Mongoose Models included:
- **User**: name, email (unique), role, createdAt
- **Project**: title, category, description, technologies, githubLink, createdAt
- **Skill**: name, level (0-100), category, createdAt
- **Internship**: company, role, location, type, description, createdAt

## API Endpoints (CRUD Operations)

**Users**
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

**Projects**
- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

**Skills**
- `GET /api/skills`
- `GET /api/skills/:id`
- `POST /api/skills`
- `PUT /api/skills/:id`
- `DELETE /api/skills/:id`

**Internships**
- `GET /api/internships`
- `GET /api/internships/:id`
- `POST /api/internships`
- `PUT /api/internships/:id`
- `DELETE /api/internships/:id`

Responses are structured as:
```json
{
  "success": true,
  "message": "Success message here",
  "data": { ... }
}
```
