// components/AddTodoForm.tsx

import React, { useState } from 'react';
import { TodoRequest } from '../types/todo';

interface AddTodoFormProps {
  onAdd: (request: TodoRequest) => Promise<void>;
}

const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [titleError, setTitleError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError('Title is required');
      return;
    }

    setTitleError('');
    setSubmitting(true);

    try {
      await onAdd({
        title: title.trim(),
        description: description.trim() || undefined,
        completed: false,
      });
      setTitle('');
      setDescription('');
      setExpanded(false);
    } catch {
      // error handled by hook
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <div className="add-form__row">
        <input
          type="text"
          className={`input input--title ${titleError ? 'input--error' : ''}`}
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (e.target.value.trim()) setTitleError('');
          }}
          onFocus={() => setExpanded(true)}
          disabled={submitting}
          aria-label="Todo title"
        />
        <button
          type="submit"
          className="btn btn--primary"
          disabled={submitting}
        >
          {submitting ? 'Adding...' : '+ Add'}
        </button>
      </div>

      {titleError && <p className="form-error">{titleError}</p>}

      {expanded && (
        <div className="add-form__extra">
          <textarea
            className="input input--description"
            placeholder="Add a description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={submitting}
            rows={2}
            aria-label="Todo description"
          />
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setExpanded(false);
              setDescription('');
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </form>
  );
};

export default AddTodoForm;
