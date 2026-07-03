import React from 'react';

interface LoadingProps {
  fullScreen?: boolean;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Loading: React.FC<LoadingProps> = ({
  fullScreen = false,
  message = 'Memuat data SCM...',
  size = 'md',
}) => {
  const spinnerSizes = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const containerStyle = fullScreen
    ? 'fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-900/10 backdrop-blur-sm'
    : 'flex flex-col items-center justify-center p-8 w-full';

  return (
    <div className={containerStyle}>
      <div className="relative flex items-center justify-center">
        {/* Outer Ring */}
        <div
          className={`animate-spin rounded-full border-t-brand-classic border-r-transparent border-b-brand-classic border-l-transparent ${spinnerSizes[size]}`}
        />
        {/* Inner Ring (offset motion for premium Fiori feeling) */}
        <div
          className={`absolute animate-spin rounded-full border-t-transparent border-r-enterprise-success border-b-transparent border-l-enterprise-success opacity-75 animation-delay-200 ${spinnerSizes[size]}`}
          style={{ animationDirection: 'reverse', animationDuration: '1.2s' }}
        />
      </div>
      {message && (
        <span className="mt-4 text-sm font-semibold text-enterprise-neutralSecondary animate-pulse">
          {message}
        </span>
      )}
    </div>
  );
};
