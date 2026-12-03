import fs from "node:fs";
import express from "express";

const PORT = process.env.PORT;
const MESSAGE = process.env.MESSAGE;

const PINGPONG_URL = process.env.PINGPONG_URL;

const app = express();

const readFile = async (filename) => {
  return await fs.readFileSync(filename, "utf-8");
};

const fetchURL = async (URL) => {
  const response = await fetch(URL);
  const data = await response.text();
  return data;
};

app.get("/", async (req, res) => {
  try {
    const file = await readFile("index.txt");
    const log = await readFile("log.txt");
    // const pong = await readFile("pong.txt");

    const pong = await fetchURL(PINGPONG_URL);

    res
      .type("text/plain")
      .send(
        `file content: ${file.trim()}\nenv variable: MESSAGE=${MESSAGE}\n${log.trim()}\n${pong}`,
      );
  } catch (error) {
    console.error(error);
  }
});

app.listen(PORT, () => {
  console.log("Log Reader started.");
  console.log(`Server is running on port: ${PORT}`);
});
