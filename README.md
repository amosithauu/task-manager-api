# Task Manager API

A lightweight RESTful API for managing tasks, built with **Node.js** and **Express**. Uses simple JSON file storage, so it runs anywhere with zero database setup.

## Features

- Full CRUD operations for tasks
- Filter tasks by `status` or `priority` via query params
- Input validation with clear error messages
- Request logging middleware
- Centralized error handling
- No external database required

## Tech Stack

- Node.js
- Express
- UUID for unique task IDs
- CORS enabled for cross-origin requests

## Getting Started

### Prerequisites

- Node.js 16+
- npm

### Installation

```bash
git clone <your-repo-url>
cd task-manager-api
npm install
```

### Running the server

```bash
npm start
```

The API will be available at `http://localhost:3000`.

For development with auto-restart:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint          | Description                          |
|--------|-------------------|---------------------------------------|
| GET    | `/api/tasks`       | List all tasks (supports filters)     |
| GET    | `/api/tasks/:id`   | Get a single task                     |
| POST   | `/api/tasks`       | Create a new task                     |
| PUT    | `/api/tasks/:id`   | Update an existing task               |
| DELETE | `/api/tasks/:id`   | Delete a task                         |

### Query Filters

```
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?status=in-progress&priority=medium
```

### Example: Create a task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write unit tests", "priority": "high"}'
```

Response:

```json
{
  "id": "a1b2c3d4-...",
  "title": "Write unit tests",
  "description": "",
  "status": "pending",
  "priority": "high",
  "createdAt": "2026-06-30T10:00:00.000Z",
  "updatedAt": "2026-06-30T10:00:00.000Z"
}
```

## Task Schema

| Field       | Type   | Required | Values                              |
|-------------|--------|----------|--------------------------------------|
| title       | string | yes      | any non-empty string                 |
| description | string | no       | any string                           |
| status      | string | no       | `pending`, `in-progress`, `completed`|
| priority    | string | no       | `low`, `medium`, `high`              |

## Running Tests

Start the server in one terminal, then run:

```bash
npm test
```

## Project Structure

```
task-manager-api/
├── data/
│   ├── store.js       # Read/write helpers for JSON storage
│   └── tasks.json      # Task data
├── routes/
│   └── tasks.js         # Task route handlers
├── tests/
│   └── api.test.js      # Smoke tests
├── server.js             # App entry point
├── package.json
└── README.md
```

## License

MIT
