"use client";

import { useEffect, useState, useRef } from "react";
import { useTodoStore } from "../store/useTodosStore";

type Props = {
  onAdd: (title: string) => void;
};

export default function AddTaskBar() {
  const { addTodo } = useTodoStore()!;

  const [title, setTitle] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) return;

    addTodo(title.trim());
    setTitle("");
    inputRef.current?.focus();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-[min(600px,90%)] mx-auto items-center gap-3 rounded-full bg-[#191a1b] px-4 py-3 text-white shadow-lg mt-4.5"
    >
      <input
        autoFocus={true}
        ref={inputRef}
        maxLength={140}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What do you want to do right now?"
        aria-label="New task"
        className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-300 pl-1.5 font-satoshi"
      />
      <button className="text-sm font-satoshi bg-white text-black px-3.5 py-[4px] rounded-full">
        Add
      </button>
    </form>
  );
}
