const express = require("express");
const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

// In-memory data (acts like database)
let tasks = [];
let idCounter = 1;

// 🟢 GET all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    data: tasks,
  });
});

// 🔵 POST create new task
app.post("/tasks", (req, res) => {
  const { title, completed } = req.body;

  // Validation
  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const newTask = {
    id: idCounter++,
    title,
    completed: completed || false,
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask,
  });
});

// 🟡 PUT update task
app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, completed } = req.body;

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.status(200).json({
    success: true,
    data: task,
  });
});

// 🔴 DELETE task
app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  const index = tasks.findIndex((t) => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  const deletedTask = tasks.splice(index, 1);

  res.status(200).json({
    success: true,
    data: deletedTask,
  });
});

// 🟣 Root route
app.get("/", (req, res) => {
  res.send("Smart Planner API is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});