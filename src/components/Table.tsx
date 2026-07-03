import React from 'react';

export interface Column<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (row: T) => React.ReactNode;
  sortable?: boolean;
  className?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (accessorKey: string) => void;
}

export function Table<T extends { id: string | number }>({
  columns,
  data,
  isLoading = false,
  emptyMessage = 'Tidak ada data yang tersedia.',
  onRowClick,
  sortColumn,
  sortDirection,
  onSort,
}: TableProps<T>) {
  const handleHeaderClick = (accessorKey: string, sortable?: boolean) => {
    if (sortable && onSort) {
      onSort(accessorKey);
    }
  };

  return (
    <div className="w-full overflow-x-auto border border-brand-border rounded bg-white shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead className="bg-enterprise-neutralLighter text-enterprise-neutralSecondary text-xs font-semibold uppercase tracking-wider border-b border-brand-border">
          <tr>
            {columns.map((column, idx) => {
              const isSorted = sortColumn === column.accessorKey;
              return (
                <th
                  key={idx}
                  className={`px-6 py-3.5 select-none ${
                    column.sortable && onSort ? 'cursor-pointer hover:bg-enterprise-neutralLight hover:text-enterprise-neutralPrimary' : ''
                  } ${column.className || ''}`}
                  onClick={() => handleHeaderClick(column.accessorKey as string, column.sortable)}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{column.header}</span>
                    {column.sortable && onSort && (
                      <span className="text-gray-400">
                        {isSorted ? (
                          sortDirection === 'asc' ? '▲' : '▼'
                        ) : (
                          '↕'
                        )}
                      </span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-border text-sm text-enterprise-neutralPrimary">
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 5 }).map((_, rIdx) => (
              <tr key={rIdx} className="animate-pulse bg-white">
                {columns.map((_, cIdx) => (
                  <td key={cIdx} className="px-6 py-4">
                    <div className="h-4 bg-enterprise-neutralLight rounded w-3/4"></div>
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            // Empty State
            <tr>
              <td colSpan={columns.length} className="px-6 py-12 text-center text-enterprise-neutralSecondary bg-white">
                <div className="flex flex-col items-center justify-center gap-2">
                  <svg className="w-10 h-10 text-enterprise-neutralTertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span>{emptyMessage}</span>
                </div>
              </td>
            </tr>
          ) : (
            // Data Rows
            data.map((row) => (
              <tr
                key={row.id}
                onClick={() => onRowClick && onRowClick(row)}
                className={`bg-white hover:bg-brand-selected transition-colors ${
                  onRowClick ? 'cursor-pointer' : ''
                }`}
              >
                {columns.map((column, cIdx) => {
                  return (
                    <td key={cIdx} className={`px-6 py-4 whitespace-nowrap ${column.className || ''}`}>
                      {column.cell
                        ? column.cell(row)
                        : (row[column.accessorKey as keyof T] as React.ReactNode)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
