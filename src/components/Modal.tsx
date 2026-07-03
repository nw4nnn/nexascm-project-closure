import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  closeOnOverlayClick = true,
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-5xl',
    full: 'max-w-full m-4 h-[calc(100vh-2rem)]',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={() => closeOnOverlayClick && onClose()}
      />

      {/* Modal Dialog */}
      <div
        className={`bg-white w-full rounded shadow-fiori-depth border border-brand-border flex flex-col z-10 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-150 ${sizes[size]}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-brand-border flex items-center justify-between">
          <h3 className="text-base font-semibold text-enterprise-neutralPrimary">
            {title || 'Dialog Box'}
          </h3>
          <Button variant="ghost" size="sm" className="p-1 min-h-0 min-w-0" onClick={onClose}>
            <X className="w-4 h-4 text-enterprise-neutralSecondary" />
          </Button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 px-6 py-5 overflow-y-auto max-h-[calc(80vh-8rem)] text-sm text-enterprise-neutralPrimary">
          {children}
        </div>

        {/* Modal Footer */}
        {footer && (
          <div className="px-6 py-4 bg-enterprise-neutralLighter border-t border-brand-border flex items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
