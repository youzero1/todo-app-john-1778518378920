import { useState, useRef, useEffect } from 'react';
import styles from './TodoItem.module.css';
import type { Todo } from '@/types';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  function handleEditStart() {
    setEditValue(todo.text);
    setEditing(true);
  }

  function handleEditSave() {
    onEdit(todo.id, editValue);
    setEditing(false);
  }

  function handleEditCancel() {
    setEditValue(todo.text);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') handleEditCancel();
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      {editing ? (
        <div className={styles.editRow}>
          <input
            ref={inputRef}
            className={styles.editInput}
            value={editValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className={clsx(styles.iconBtn, styles.saveBtn)} onClick={handleEditSave} aria-label="Save">
            <Check size={16} />
          </button>
          <button className={clsx(styles.iconBtn, styles.cancelBtn)} onClick={handleEditCancel} aria-label="Cancel">
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className={styles.row}>
          <button
            className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
            onClick={() => onToggle(todo.id)}
            aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
          >
            {todo.completed && <Check size={13} strokeWidth={3} />}
          </button>
          <span
            className={clsx(styles.text, todo.completed && styles.textCompleted)}
            onDoubleClick={handleEditStart}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
          <div className={styles.actions}>
            <button
              className={clsx(styles.iconBtn, styles.editBtn)}
              onClick={handleEditStart}
              aria-label="Edit"
            >
              <Pencil size={15} />
            </button>
            <button
              className={clsx(styles.iconBtn, styles.deleteBtn)}
              onClick={() => onDelete(todo.id)}
              aria-label="Delete"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
