import React, { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const todoAdd = (e) => {
    e.preventDefault();

    const trimmedTodo = todo.trim();
    if (!trimmedTodo) return;

    addTodo({ todo: trimmedTodo, completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={todoAdd} className="flex gap-2">
      <input
        type="text"
        placeholder="Enter TODO"
        className="w-full bg-gray-200 border border-black p-2 rounded"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        autoFocus
      />
      <button
        type="submit"
        className="bg-red-400 border border-black w-[200px] p-2 rounded"
        aria-label="Add todo"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
