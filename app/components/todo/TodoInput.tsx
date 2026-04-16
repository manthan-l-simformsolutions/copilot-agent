"use client";

import { memo } from "react";
import styles from "./TodoApp.module.css";

type TodoInputProps = {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
};

function TodoInputComponent({ value, onChange, onAdd }: TodoInputProps) {
  const isDisabled = value.trim().length === 0;

  return (
    <div className={styles.inputRow}>
      <input
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Add a todo"
      />
      <button className={styles.primaryButton} onClick={onAdd} disabled={isDisabled}>
        Add
      </button>
    </div>
  );
}

const TodoInput = memo(TodoInputComponent);

export default TodoInput;
