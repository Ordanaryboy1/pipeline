const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("API running ✅");
});

// ✅ GET all todos
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result);
  });
});

// ✅ GET single todo
app.get("/todos/:id", (req, res) => {
  db.query(
    "SELECT * FROM todos WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.length === 0)
        return res.status(404).json({ message: "Todo not found" });

      res.json(result[0]);
    }
  );
});

// ✅ ADD todo
app.post("/todos", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ message: "Task is required" });
  }

  db.query(
    "INSERT INTO todos (task, completed) VALUES (?, false)",
    [task],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      res.status(201).json({
        id: result.insertId,
        task,
        completed: false
      });
    }
  );
});

// ✅ UPDATE todo (task / completed)
app.put("/todos/:id", (req, res) => {
  const { task, completed } = req.body;
  const { id } = req.params;

  if (task === undefined && completed === undefined) {
    return res.status(400).json({ message: "Nothing to update" });
  }

  let query = "UPDATE todos SET ";
  const values = [];

  if (task !== undefined) {
    query += "task = ?, ";
    values.push(task);
  }

  if (completed !== undefined) {
    query += "completed = ?, ";
    values.push(completed);
  }

  query = query.slice(0, -2);
  query += " WHERE id = ?";
  values.push(id);

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Todo not found" });

    res.json({ message: "Todo updated successfully" });
  });
});

// ✅ DELETE todo
app.delete("/todos/:id", (req, res) => {
  db.query(
    "DELETE FROM todos WHERE id = ?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Todo deleted" });
    }
  );
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
