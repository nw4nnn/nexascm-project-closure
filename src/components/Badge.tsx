import React from 'react';

type BadgeColor = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  variant?: 'filled' | 'light';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  color = 'neutral',
  variant = 'light',
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold select-none';

  const styles = {
    filled: {
      success: 'bg-enterprise-success text-white',
      warning: 'bg-enterprise-warning text-white',
      danger: 'bg-enterprise-danger text-white',
      info: 'bg-brand-classic text-white',
      neutral: 'bg-enterprise-neutralSecondary text-white',
    },
    light: {
      success: 'bg-emerald-50 text-enterprise-success border border-emerald-200',
      warning: 'bg-orange-50 text-enterprise-warning border border-orange-200',
      danger: 'bg-red-50 text-enterprise-danger border border-red-200',
      info: 'bg-brand-light text-brand-classic border border-blue-200',
      neutral: 'bg-enterprise-neutralLight text-enterprise-neutralPrimary border border-brand-border',
    },
  };

  return (
    <span className={`${baseStyles} ${styles[variant][color]} ${className}`}>
      {children}
    </span>
  );
};
