import express from "express";

const PORT = process.env.PORT;
const app = express();

app.get("/image", (req, res) => {
  res.sendFile("image.jpg", { root: process.cwd() }, (err) => {
    if (err) {
      console.error("Error sending file: ", err);
      res.status(500).send("Error downloading file.");
    } else {
      console.log("File sent successfully.");
    }
  });
});

app.listen(PORT, () => {
  console.log("Todo API started.");
  console.log(`Server is runnig on port: ${PORT}`);
});
