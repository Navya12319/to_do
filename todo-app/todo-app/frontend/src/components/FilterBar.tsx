// components/FilterBar.tsx

import React from 'react';
import { FilterType } from '../types/todo';

interface FilterBarProps {
  current: FilterType;
  onChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}

const FILTERS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

const FilterBar: React.FC<FilterBarProps> = ({ current, onChange, counts }) => {
  return (
    <div className="filter-bar">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`filter-bar__btn ${current === value ? 'filter-bar__btn--active' : ''}`}
          onClick={() => onChange(value)}
          aria-pressed={current === value}
        >
          {label}
          <span className="filter-bar__count">{counts[value]}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
