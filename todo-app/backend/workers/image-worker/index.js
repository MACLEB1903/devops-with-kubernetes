import fs from "node:fs/promises";

const URL = "https://picsum.photos/1200";

(async () => {
  console.log("Image Worker started.");
  try {
    const response = await fetch(URL);

    const buffer = Buffer.from(await response.arrayBuffer());
    await fs.writeFile("./image.jpg", buffer);
  } catch (error) {
    console.error(error);
    console.error("Failed to download image.");
  }
})();
