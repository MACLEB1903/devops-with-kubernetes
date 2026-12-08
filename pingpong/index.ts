// import fs from "node:fs";
import { Client } from "pg";
import express, { type Express, type Request, type Response } from "express";

const PORT = process.env.PORT;
const app: Express = express();

const client = new Client({
  database: process.env.POSTGRES_DB,

  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT),

  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
});

client.connect();

//@ts-ignore
const getPongs = async () => {
  const results = await client.query(`
    UPDATE pingpong
    SET count = count + 1
    RETURNING count
  `);
  return results.rows[0].count;
};

app.get("/pingpong", async (req: Request, res: Response) => {
  try {
    const pong = await getPongs();
    res.send(`Ping / Pongs: ${pong}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Database error!");
  }
});

app.listen(PORT, () => {
  console.log("Pingpong started.");
  console.log(`Server is running on port: ${PORT}`);
});
