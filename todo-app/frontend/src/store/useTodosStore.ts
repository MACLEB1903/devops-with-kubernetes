import { create } from "zustand";
import { getTodos, addTodo, toggleTodo, deleteTodo } from "@/api/todoApi";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  getTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>()((set) => ({
  todos: [],

  getTodos: async () => {
    try {
      const data = await getTodos();
      if (Array.isArray(data)) {
        set({ todos: data });
      }
    } catch (error) {
      console.error(error);
    }
  },

  addTodo: async (title) => {
    try {
      const newTodo = await addTodo(title);
      set((state) => ({
        todos: [...state.todos, newTodo],
      }));
    } catch (error) {
      console.error(error);
    }
  },

  toggleTodo: async (id) => {
    try {
      const updatedTodo = await toggleTodo(id);
      set((state) => ({
        todos: state.todos.map((todo) => (todo.id === id ? updatedTodo : todo)),
      }));
    } catch (error) {
      console.error(error);
    }
  },

  deleteTodo: async (id) => {
    try {
      await deleteTodo(id);
      set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id),
      }));
    } catch (error) {
      console.error(error);
    }
  },
}));
