import express from "express";
import crypto from "node:crypto";

const PORT = process.env.PORT;
const app = express();

let todos = [];

app.use(express.json());

app.get("/todos", (req, res) => {
  res.send(todos);
});

app.post("/todos", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json("Title is required.");
  }

  const newTodo = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };

  todos.push(newTodo);
  res.send(todos);
});

app.put("/todos/:id", (req, res) => {
  const todo = todos.find((todo) => String(todo.id) === String(req.params.id));

  if (!todo) {
    return res.status(404).json("Todo not found.");
  }

  todo.completed = !todo.completed;
  res.json(todos);
});

app.delete("/todos/:id", (req, res) => {
  const todo = todos.find((todo) => String(todo.id) === String(req.params.id));
  if (!todo) {
    return res.status(404).json("Todo not found.");
  }

  todos = todos.filter(({ id }) => id !== req.params.id);
  res.json(todos);
});

app.listen(PORT, () => {
  console.log("Todo API started.");
  console.log(`Server is runnig on port: ${PORT}`);
});
