import React, { useEffect, useState } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';

interface SearchProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  debounceMs?: number;
  className?: string;
}

export const Search: React.FC<SearchProps> = ({
  placeholder = 'Cari...',
  value,
  onChange,
  debounceMs = 300,
  className = '',
}) => {
  const [localValue, setLocalValue] = useState(value);

  // Sync state if controlled value changes externally
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Debounced callback
  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localValue);
    }, debounceMs);

    return () => clearTimeout(handler);
  }, [localValue, onChange, debounceMs]);

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className={`relative flex items-center w-full max-w-md ${className}`}>
      <div className="absolute left-3.5 pointer-events-none text-enterprise-neutralSecondary">
        <SearchIcon className="w-4 h-4" />
      </div>
      <input
        type="text"
        className="w-full bg-white text-sm text-enterprise-neutralPrimary pl-10 pr-9 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-classic focus:ring-1 focus:ring-brand-classic transition-colors"
        placeholder={placeholder}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 p-0.5 rounded-full hover:bg-enterprise-neutralLight text-enterprise-neutralSecondary hover:text-enterprise-neutralPrimary transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
