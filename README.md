# Unearthed

A full-stack gift discovery web application where users can browse, submit, and manage unique gift ideas for any audience and budget.

## Features

- Browse a curated list of community-submitted gifts
- View detailed information for each gift
- Submit new gift ideas
- Edit or delete existing gifts

## Tech Stack

**Frontend**
- React 18
- React Router v6
- Vite

**Backend**
- Node.js / Express 5
- PostgreSQL
- pg (node-postgres)

## Project Structure

```
unearthed/
├── client/         # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route-level page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
└── server/         # Express backend
    ├── config/     # Database and environment setup
    ├── controllers/
    ├── data/       # Seed data
    ├── routes/
    └── server.js
```

## API Endpoints

| Method | Endpoint      | Description        |
|--------|---------------|--------------------|
| GET    | `/gifts`      | Get all gifts      |
| POST   | `/gifts`      | Create a new gift  |
| PATCH  | `/gifts/:id`  | Update a gift      |
| DELETE | `/gifts/:id`  | Delete a gift      |

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL database

### Environment Variables

Create a `.env` file in the `server/` directory with the following:

```
PGUSER=your_db_user
PGPASSWORD=your_db_password
PGHOST=your_db_host
PGDATABASE=your_db_name
PGPORT=5432
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/unearthed.git
   cd unearthed
   ```

2. Install server dependencies and start the backend:
   ```bash
   cd server
   npm install
   npm start
   ```
   The server resets and seeds the database on each start, then listens on `http://localhost:3000`.

3. Install client dependencies and start the frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.
