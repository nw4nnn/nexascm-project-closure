import React from 'react';
import { Filter as FilterIcon } from 'lucide-react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterProps {
  label?: string;
  options: FilterOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  className?: string;
}

export const Filter: React.FC<FilterProps> = ({
  label,
  options,
  selectedValue,
  onChange,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {label && (
        <span className="text-xs font-semibold text-enterprise-neutralSecondary uppercase tracking-wider whitespace-nowrap">
          {label}
        </span>
      )}
      <div className="relative flex items-center">
        <div className="absolute left-3 pointer-events-none text-enterprise-neutralSecondary">
          <FilterIcon className="w-3.5 h-3.5" />
        </div>
        <select
          className="bg-white text-sm text-enterprise-neutralPrimary pl-9 pr-8 py-2 border border-brand-border rounded cursor-pointer focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic appearance-none transition-colors"
          value={selectedValue}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((option, idx) => (
            <option key={idx} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 pointer-events-none text-enterprise-neutralSecondary">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};
