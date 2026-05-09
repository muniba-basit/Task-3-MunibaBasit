const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// ✅ Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // XAMPP default
  database: "smart_planner",
});

db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});


// 🟢 GET all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    res.status(200).json({
      success: true,
      data: results,
    });
  });
});


// 🔵 POST create new task
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  // ✅ Validation
  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Valid title is required",
    });
  }

  const validStatus = ["pending", "completed"];

  if (status && !validStatus.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be 'pending' or 'completed'",
    });
  }

  const query = `
    INSERT INTO tasks (title, description, status)
    VALUES (?, ?, ?)
  `;

  db.query(
    query,
    [title.trim(), description || null, status || "pending"],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to create task",
        });
      }

      res.status(201).json({
        success: true,
        data: {
          id: result.insertId,
          title,
          description,
          status: status || "pending",
        },
      });
    }
  );
});


// 🟡 PUT update task
app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, description, status } = req.body;

  // ✅ ID validation
  if (isNaN(taskId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }

  const validStatus = ["pending", "completed"];

  if (status && !validStatus.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid status value",
    });
  }

  // Check if task exists
  db.query("SELECT * FROM tasks WHERE id = ?", [taskId], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const existing = results[0];

    const updatedTitle = title !== undefined ? title : existing.title;
    const updatedDescription =
      description !== undefined ? description : existing.description;
    const updatedStatus =
      status !== undefined ? status : existing.status;

    const updateQuery = `
      UPDATE tasks
      SET title = ?, description = ?, status = ?
      WHERE id = ?
    `;

    db.query(
      updateQuery,
      [updatedTitle, updatedDescription, updatedStatus, taskId],
      (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Update failed",
          });
        }

        res.status(200).json({
          success: true,
          data: {
            id: taskId,
            title: updatedTitle,
            description: updatedDescription,
            status: updatedStatus,
          },
        });
      }
    );
  });
});


// 🔴 DELETE task
app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  if (isNaN(taskId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }

  db.query("SELECT * FROM tasks WHERE id = ?", [taskId], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    db.query("DELETE FROM tasks WHERE id = ?", [taskId], (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Delete failed",
        });
      }

      res.status(200).json({
        success: true,
        message: "Task deleted successfully",
      });
    });
  });
});


// 🟣 Root route
app.get("/", (req, res) => {
  res.send("Smart Planner API with MySQL is running 🚀");
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});