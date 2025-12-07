import React from 'react';

function FilterButtons({ filter, setFilter, todos }) {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
    { key: 'high', label: 'High Priority' },
    { key: 'medium', label: 'Medium Priority' },
    { key: 'low', label: 'Low Priority' }
  ];

  const getCount = (filterKey) => {
    switch (filterKey) {
      case 'active':
        return todos.filter(todo => !todo.completed).length;
      case 'completed':
        return todos.filter(todo => todo.completed).length;
      case 'high':
        return todos.filter(todo => todo.priority === 'high').length;
      case 'medium':
        return todos.filter(todo => todo.priority === 'medium').length;
      case 'low':
        return todos.filter(todo => todo.priority === 'low').length;
      default:
        return todos.length;
    }
  };

  return (
    <div className="filter-buttons">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`filter-btn ${filter === key ? 'active' : ''}`}
        >
          {label} ({getCount(key)})
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;