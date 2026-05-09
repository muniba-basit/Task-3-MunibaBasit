# 🚀 Smart Planner API

A lightweight RESTful API built with Node.js and Express to power the Smart Daily Planner application. This backend manages task persistence and provides standard CRUD operations.

## 🛠️ Tech Stack

- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web framework for building the API.
- **In-Memory Storage**: Current implementation uses a local array for rapid development (resets on server restart).

## 🚦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Navigate to the backend directory:
   ```bash
   cd "backend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Server
Start the server on `http://localhost:5000`:
```bash
node server.js
```

## 📡 API Endpoints

| Method | Endpoint      | Description             |
| :----- | :------------ | :---------------------- |
| `GET`  | `/`           | Health check            |
| `GET`  | `/tasks`      | Retrieve all tasks      |
| `POST` | `/tasks`      | Create a new task       |
| `PUT`  | `/tasks/:id`  | Update an existing task |
| `DELETE` | `/tasks/:id`| Remove a task           |

### Data Models

**Task Object:**
```json
{
  "id": 1,
  "title": "Complete project documentation",
  "completed": false
}
```

## 📝 Notes
- The server uses `express.json()` middleware to parse incoming request bodies.
- Validation is included for the `POST /tasks` endpoint to ensure a `title` is provided.