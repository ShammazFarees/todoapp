import React, { useState } from 'react';

function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      editTodo(todo.id, editText.trim());
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleString();
  };

  const getPriorityClass = () => {
    return `priority-${todo.priority}`;
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleEdit}
            autoFocus
            className="edit-input"
          />
        ) : (
          <span className="todo-text">{todo.text}</span>
        )}
        
        <span className={`priority-badge ${getPriorityClass()}`}>
          {todo.priority}
        </span>
        
        {todo.dueDate && (
          <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
            {formatDate(todo.dueDate)}
          </span>
        )}
      </div>
      
      <div className="todo-actions">
        <button
          onClick={handleEdit}
          className="edit-btn"
          title="Edit task"
        >
          {isEditing ? '💾' : '✏️'}
        </button>
        
        <button
          onClick={() => deleteTodo(todo.id)}
          className="delete-btn"
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;