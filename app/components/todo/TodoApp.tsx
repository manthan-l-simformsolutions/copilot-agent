"use client";

import { useCallback, useRef, useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import type { Todo } from "./types";
import styles from "./TodoApp.module.css";

export default function TodoApp() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const nextId = useRef(1);

  const handleAddTodo = useCallback(() => {
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      return;
    }

    const todoToAdd: Todo = {
      id: nextId.current,
      text: trimmedValue,
    };

    nextId.current += 1;
    setTodos((currentTodos) => [...currentTodos, todoToAdd]);
    setInputValue("");
  }, [inputValue]);

  const handleDeleteTodo = useCallback((id: number) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }, []);

  const handleSaveTodo = useCallback((id: number, updatedText: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) => (todo.id === id ? { ...todo, text: updatedText } : todo)),
    );
  }, []);

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>Todo List</h1>
        <TodoInput value={inputValue} onChange={setInputValue} onAdd={handleAddTodo} />
        <TodoList todos={todos} onDelete={handleDeleteTodo} onSave={handleSaveTodo} />
      </section>
    </main>
  );
}
