// components/TodoItem.tsx

import React, { useState, useRef, useEffect } from 'react';
import { Todo, TodoRequest } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onUpdate: (id: number, req: TodoRequest) => Promise<void>;
  onDelete: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [saving, setSaving] = useState(false);
  const [titleError, setTitleError] = useState('');
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [isEditing]);

  const handleEdit = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setTitleError('');
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!editTitle.trim()) {
      setTitleError('Title cannot be empty');
      return;
    }

    setSaving(true);
    try {
      await onUpdate(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
        completed: todo.completed,
      });
      setIsEditing(false);
    } catch {
      // error surfaced via hook
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTitleError('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') handleCancel();
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isEditing) {
    return (
      <li className="todo-item todo-item--editing">
        <div className="todo-item__edit-fields">
          <input
            ref={titleInputRef}
            className={`input input--inline ${titleError ? 'input--error' : ''}`}
            value={editTitle}
            onChange={(e) => {
              setEditTitle(e.target.value);
              if (e.target.value.trim()) setTitleError('');
            }}
            onKeyDown={handleKeyDown}
            disabled={saving}
            aria-label="Edit title"
          />
          {titleError && <p className="form-error">{titleError}</p>}
          <textarea
            className="input input--description"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={saving}
            rows={2}
            placeholder="Description (optional)"
            aria-label="Edit description"
          />
        </div>
        <div className="todo-item__edit-actions">
          <button
            className="btn btn--primary btn--sm"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button
            className="btn btn--ghost btn--sm"
            onClick={handleCancel}
            disabled={saving}
          >
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>
      <div className="todo-item__left">
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <div className="todo-item__content">
          <span className="todo-item__title">{todo.title}</span>
          {todo.description && (
            <span className="todo-item__description">{todo.description}</span>
          )}
          <span className="todo-item__date">{formatDate(todo.createdAt)}</span>
        </div>
      </div>

      <div className="todo-item__actions">
        <button
          className="btn btn--icon"
          onClick={handleEdit}
          title="Edit"
          aria-label="Edit todo"
        >
          ✏️
        </button>
        <button
          className="btn btn--icon btn--danger"
          onClick={() => onDelete(todo.id)}
          title="Delete"
          aria-label="Delete todo"
        >
          🗑️
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
