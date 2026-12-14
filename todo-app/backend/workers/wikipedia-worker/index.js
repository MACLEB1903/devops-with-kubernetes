const BACKEND_URL = process.env.BACKEND_URL;

const addTodo = async (title) => {
  const response = await fetch(BACKEND_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to add todo");
  }

  console.log("Todo added successfully.");
};

(async () => {
  const response = await fetch("https://en.wikipedia.org/wiki/Special:Random");
  //  const data = await response.text();
  //  const title = data.match(/<title>(.*?)<\/title>/)[1];
  const url = await response.url;

  addTodo(`Read: ${url}`);
})();
