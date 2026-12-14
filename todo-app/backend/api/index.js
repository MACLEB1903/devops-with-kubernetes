import express from "express";
import { Pool } from "pg";

const PORT = process.env.PORT || 8080;
const app = express();

const pool = new Pool({
  database: process.env.POSTGRES_DB,
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
});

app.use(express.json());

app.get("/todos", async (req, res) => {
  try {
    const todos = await pool.query("SELECT * FROM todos ORDER BY id ASC");
    res.json(todos.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

app.post("/todos", async (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required." });
  }

  try {
    const todos = await pool.query(
      "INSERT INTO todos (title) VALUES ($1) RETURNING *",
      [title],
    );

    res.status(201).json(todos.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create todo" });
  }
});

app.put("/todos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const todos = await pool.query(
      `UPDATE todos
       SET completed = NOT completed
       WHERE id = $1
       RETURNING *`,
      [id],
    );

    if (todos.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found." });
    }

    res.json(todos.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update todo" });
  }
});

app.delete("/todos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const todos = await pool.query(
      "DELETE FROM todos WHERE id = $1 RETURNING *",
      [id],
    );

    if (todos.rows.length === 0) {
      return res.status(404).json({ error: "Todo not found." });
    }

    res.json(todos.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

async function startServer() {
  try {
    await pool.query("SELECT 1");

    app.listen(PORT, () => {
      console.log(`Todo API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to PostgreSQL:", error);
    process.exit(1);
  }
}

startServer();
