import fs from "node:fs/promises";

const URL = "https://picsum.photos/1200";

console.log("Image Worker started.");

const downloadImage = async () => {
  try {
    const response = await fetch(URL);

    const buffer = Buffer.from(await response.arrayBuffer());
    await fs.writeFile("./image.jpg", buffer);
  } catch (error) {
    console.error(error);
    console.error("Failed to download image.");
  }
};

downloadImage();

setInterval(
  () => {
    downloadImage();
  },
  10 * 60 * 1000,
);
