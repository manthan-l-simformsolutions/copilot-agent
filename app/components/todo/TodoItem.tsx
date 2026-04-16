"use client";

import { memo, useState } from "react";
import styles from "./TodoApp.module.css";
import type { Todo } from "./types";

type TodoItemProps = {
  todo: Todo;
  onDelete: (id: number) => void;
  onSave: (id: number, text: string) => void;
};

function TodoItemComponent({ todo, onDelete, onSave }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const isSaveDisabled = draft.trim().length === 0;

  const startEditing = () => {
    setDraft(todo.text);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  const saveTodo = () => {
    const trimmedText = draft.trim();
    if (!trimmedText) {
      return;
    }

    onSave(todo.id, trimmedText);
    setIsEditing(false);
  };

  return (
    <li className={styles.todoItem}>
      {isEditing ? (
        <input className={styles.editInput} value={draft} onChange={(event) => setDraft(event.target.value)} />
      ) : (
        <span className={styles.todoText}>{todo.text}</span>
      )}

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button className={styles.secondaryButton} onClick={saveTodo} disabled={isSaveDisabled}>
              Save
            </button>
            <button className={styles.ghostButton} onClick={cancelEditing}>
              Cancel
            </button>
          </>
        ) : (
          <button className={styles.secondaryButton} onClick={startEditing}>
            Edit
          </button>
        )}
        <button className={styles.dangerButton} onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

const TodoItem = memo(TodoItemComponent);

export default TodoItem;
