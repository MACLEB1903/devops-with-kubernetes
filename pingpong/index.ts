// import fs from "node:fs";
import express, { type Express, type Request, type Response } from "express";

const PORT = process.env.PORT;
const app: Express = express();

let pong = 0;

app.get("/pingpong", (req: Request, res: Response) => {
  pong++;
  const response = `Ping / Pongs: ${pong}`;

  //  fs.writeFileSync("pong.txt", response);
  res.send(response);
});

app.listen(PORT, () => {
  console.log("Pingpong started.");
  console.log(`Server is running on port: ${PORT}`);
});
