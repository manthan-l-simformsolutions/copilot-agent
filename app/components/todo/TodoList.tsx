"use client";

import { memo } from "react";
import TodoItem from "./TodoItem";
import type { Todo } from "./types";
import styles from "./TodoApp.module.css";

type TodoListProps = {
  todos: Todo[];
  onDelete: (id: number) => void;
  onSave: (id: number, text: string) => void;
};

function TodoListComponent({ todos, onDelete, onSave }: TodoListProps) {
  if (todos.length === 0) {
    return <p className={styles.emptyState}>No todos yet. Add one above.</p>;
  }

  return (
    <ul className={styles.todoList}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onSave={onSave} />
      ))}
    </ul>
  );
}

const TodoList = memo(TodoListComponent);

export default TodoList;
