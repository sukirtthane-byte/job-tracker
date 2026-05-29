# Job Application Tracker

A full-stack CRUD app to track your job applications. Built with React, FastAPI, and MongoDB in a three-tier architecture.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend (Presentation) | React 18 + Vite |
| Backend (Business Logic) | FastAPI (Python) |
| Database (Data Access) | MongoDB + Motor (async) |

## Features

- Add, view, edit, and delete job applications
- Track status: Saved, Applied, Phone Screen, Interview, Offer, Rejected, Withdrawn
- Filter by status and search by company or role
- Dashboard with stats overview
- Store salary range, deadline, contact info, notes, and job link
- Swagger UI auto-docs at `/docs`

---

## Running Locally (without Docker)

### Prerequisites

- Python 3.10+
- Node.js 18+
- MongoDB running on `localhost:27017`

### 1. Start MongoDB

Make sure MongoDB is running locally. If you have it installed:

```bash
mongod
```

Or use MongoDB Atlas and update the `MONGO_URL` in your `.env`.

### 2. Backend

```bash
cd backend
cp .env.example .env
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at `http://localhost:8000`
Swagger docs at `http://localhost:8000/docs`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

---

## Running with Docker

Make sure Docker and Docker Compose are installed.

```bash
docker-compose up --build
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- Swagger: `http://localhost:8000/docs`

To stop:

```bash
docker-compose down
```

To stop and remove data volumes:

```bash
docker-compose down -v
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications/` | List all applications |
| GET | `/api/applications/{id}` | Get one application |
| POST | `/api/applications/` | Create application |
| PUT | `/api/applications/{id}` | Update application |
| DELETE | `/api/applications/{id}` | Delete application |
| GET | `/api/applications/stats` | Get status counts |

Query params for GET `/api/applications/`:
- `status` — filter by status value (e.g. `applied`, `interview`)
- `search` — search company or role name

---

## Project Structure

```
job-tracker/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── database/
│   │   └── mongo.py
│   ├── models/
│   │   └── application_model.py
│   ├── controllers/
│   │   └── application_controller.py
│   └── routes/
│       └── application_routes.py
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── docker-compose.yml
```

---

## Environment Variables

### Backend (`backend/.env`)

```
MONGO_URL=mongodb://localhost:27017
DB_NAME=job_tracker
```
