import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-brand-classic focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer';
  
  const variants = {
    primary: 'bg-brand-classic text-white hover:bg-brand-hover active:bg-brand-dark shadow-sm border border-transparent',
    secondary: 'bg-enterprise-neutralLight text-enterprise-neutralPrimary hover:bg-brand-light active:bg-brand-selected border border-brand-border',
    success: 'bg-enterprise-success text-white hover:bg-emerald-700 active:bg-emerald-800 shadow-sm border border-transparent',
    danger: 'bg-enterprise-danger text-white hover:bg-red-700 active:bg-red-800 shadow-sm border border-transparent',
    warning: 'bg-enterprise-warning text-white hover:bg-orange-600 active:bg-orange-700 shadow-sm border border-transparent',
    outline: 'bg-transparent text-brand-classic border border-brand-classic hover:bg-brand-selected',
    ghost: 'bg-transparent text-enterprise-neutralSecondary hover:bg-enterprise-neutralLight hover:text-enterprise-neutralPrimary',
  };

  const sizes = {
    sm: 'text-xs px-2.5 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {!isLoading && leftIcon && <span className="inline-flex">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="inline-flex">{rightIcon}</span>}
    </button>
  );
};
