import React from 'react';

interface CardProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerActions?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  isLoading?: boolean;
  onClick?: () => void;
  variant?: 'default' | 'fiori' | 'dynamics';
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  headerActions,
  footer,
  children,
  className = '',
  isLoading = false,
  onClick,
  variant = 'dynamics',
}) => {
  const isClickable = !!onClick;
  
  const variantShadows = {
    default: 'shadow-sm border border-brand-border',
    fiori: 'shadow-fiori-card border border-brand-border hover:shadow-fiori-depth transition-shadow duration-200',
    dynamics: 'shadow-dynamics-shadow border border-brand-border hover:border-brand-classic transition-colors duration-150',
  };

  const baseStyles = `bg-white rounded overflow-hidden flex flex-col ${variantShadows[variant]} ${
    isClickable ? 'cursor-pointer select-none' : ''
  }`;

  return (
    <div className={`${baseStyles} ${className}`} onClick={onClick}>
      {/* Card Header */}
      {(title || subtitle || headerActions) && (
        <div className="px-5 py-4 border-b border-brand-border flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {title && (
              <h3 className="text-base font-semibold text-enterprise-neutralPrimary truncate">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-enterprise-neutralSecondary mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
          {headerActions && <div className="flex items-center gap-2">{headerActions}</div>}
        </div>
      )}

      {/* Card Body */}
      <div className="flex-1 p-5 relative">
        {isLoading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-enterprise-neutralLight rounded w-3/4"></div>
            <div className="h-10 bg-enterprise-neutralLight rounded"></div>
            <div className="h-4 bg-enterprise-neutralLight rounded w-5/6"></div>
          </div>
        ) : (
          children
        )}
      </div>

      {/* Card Footer */}
      {footer && (
        <div className="px-5 py-3.5 bg-enterprise-neutralLighter border-t border-brand-border text-xs flex items-center justify-between text-enterprise-neutralSecondary">
          {footer}
        </div>
      )}
    </div>
  );
};
