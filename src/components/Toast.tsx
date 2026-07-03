import React from 'react';
import { useToast, type ToastItem } from '../hooks/useToast';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
    error: <AlertCircle className="w-5 h-5 text-red-600" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    info: <Info className="w-5 h-5 text-blue-600" />,
  };

  const bgStyles = {
    success: 'bg-emerald-50 border-emerald-200 text-enterprise-neutralPrimary',
    error: 'bg-red-50 border-red-200 text-enterprise-neutralPrimary',
    warning: 'bg-amber-50 border-amber-200 text-enterprise-neutralPrimary',
    info: 'bg-blue-50 border-blue-200 text-enterprise-neutralPrimary',
  };

  return (
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      {toasts.map((toast: ToastItem) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-4 rounded shadow-fiori-depth border pointer-events-auto transform transition-all duration-300 animate-in slide-in-from-right-10 ${
            bgStyles[toast.type]
          }`}
          role="alert"
        >
          <div className="flex-shrink-0">{icons[toast.type]}</div>
          <div className="flex-1 text-sm font-medium leading-tight pt-0.5">
            {toast.message}
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="flex-shrink-0 p-0.5 rounded-full hover:bg-black/5 text-enterprise-neutralSecondary hover:text-enterprise-neutralPrimary transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
