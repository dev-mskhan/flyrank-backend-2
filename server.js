const express = require("express");
const swaggerUi = require("swagger-ui-express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let tasks = [
  { id: 1, title: "Buy milk", done: false },
  { id: 2, title: "Read a book", done: false },
  { id: 3, title: "Write the project report", done: true }
];

let nextId = 4;

function findTask(id) {
  return tasks.find((t) => t.id === id);
}

function isValidTitle(value) {
  return typeof value === "string" && value.trim().length > 0;
}

app.get("/", (req, res) => {
  res.json({
    name: "Task API",
    version: "1.0",
    endpoints: ["/tasks", "/health", "/docs"]
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }
  const task = findTask(id);
  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }
  res.json(task);
});

app.post("/tasks", (req, res) => {
  const body = req.body || {};
  if (!isValidTitle(body.title)) {
    return res.status(400).json({ error: "Field 'title' is required and must be a non-empty string" });
  }
  const newTask = {
    id: nextId++,
    title: body.title.trim(),
    done: typeof body.done === "boolean" ? body.done : false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }
  const task = findTask(id);
  if (!task) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }
  const body = req.body || {};
  if (body.title !== undefined && !isValidTitle(body.title)) {
    return res.status(400).json({ error: "Field 'title' must be a non-empty string" });
  }
  if (body.done !== undefined && typeof body.done !== "boolean") {
    return res.status(400).json({ error: "Field 'done' must be a boolean" });
  }
  if (body.title === undefined && body.done === undefined) {
    return res.status(400).json({ error: "Provide at least 'title' or 'done' to update" });
  }
  if (body.title !== undefined) task.title = body.title.trim();
  if (body.done !== undefined) task.done = body.done;
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid task id" });
  }
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Task ${id} not found` });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

try {
  const openapiPath = path.join(__dirname, "openapi.json");
  const openapiDocument = JSON.parse(fs.readFileSync(openapiPath, "utf8"));
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));
} catch (err) {
  console.error("Failed to load openapi.json:", err.message);
}

app.listen(PORT, () => {
  console.log(`Task API listening at http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/docs`);
});

module.exports = app;
