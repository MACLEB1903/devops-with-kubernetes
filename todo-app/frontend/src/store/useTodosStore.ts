import { create } from "zustand";
import { getTodos } from "@/api/todoApi";
import { addTodo } from "@/api/todoApi";
import { toggleTodo } from "@/api/todoApi";
import { deleteTodo } from "@/api/todoApi";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoState {
  todos: Todo[];
  getTodos: () => void;
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

export const useTodoStore = create<TodoState>()((set) => ({
  todos: [],
  getTodos: async () => {
    try {
      const data = await getTodos();
      set({ todos: data });
    } catch (error) {
      console.error(error);
    }
  },

  addTodo: async (title) => {
    try {
      const data = await addTodo(title);
      set({ todos: data });
    } catch (error) {
      console.error(error);
    }
  },

  toggleTodo: async (id) => {
    try {
      const data = await toggleTodo(id);
      set({ todos: data });
    } catch (error) {
      console.error(error);
    }
  },

  deleteTodo: async (id) => {
    try {
      const data = await deleteTodo(id);
      set({ todos: data });
    } catch (error) {
      console.error(error);
    }
  },
}));
