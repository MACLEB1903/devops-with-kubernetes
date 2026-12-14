export const getTodos = async () => {
  const response = await fetch("/todos");
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to fetch todos");
  }

  return data;
};

export const addTodo = async (title: string) => {
  const response = await fetch("/todos", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to add todo");
  }

  return data;
};

export const toggleTodo = async (id: string) => {
  const response = await fetch(`/todos/${id}`, {
    method: "PUT",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to toggle todo");
  }

  return data;
};

export const deleteTodo = async (id: string) => {
  const response = await fetch(`/todos/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.error || "Failed to delete todo");
  }

  return data;
};
