import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50],
  className = '',
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 py-3 px-4 bg-white border border-brand-border rounded shadow-sm text-sm text-enterprise-neutralSecondary ${className}`}>
      <div className="flex items-center gap-4">
        {onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span>Baris per halaman:</span>
            <select
              className="bg-white border border-brand-border rounded px-1.5 py-1 text-xs text-enterprise-neutralPrimary focus:outline-none focus:border-brand-classic"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
        <span>
          Menampilkan <strong className="text-enterprise-neutralPrimary font-semibold">{totalItems === 0 ? 0 : startItem}</strong> s/d{' '}
          <strong className="text-enterprise-neutralPrimary font-semibold">{endItem}</strong> dari{' '}
          <strong className="text-enterprise-neutralPrimary font-semibold">{totalItems}</strong> entri
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrev}
          disabled={currentPage === 1}
          leftIcon={<ChevronLeft className="w-3.5 h-3.5" />}
        >
          Sebelumnya
        </Button>
        <div className="hidden sm:flex items-center px-4 font-medium text-enterprise-neutralPrimary">
          Halaman {currentPage} dari {totalPages}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleNext}
          disabled={currentPage === totalPages}
          rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
        >
          Berikutnya
        </Button>
      </div>
    </div>
  );
};
