import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  variant?: 'default' | 'elevated';
  className?: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  variant = 'default',
  className,
  children,
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200';
  
  const variants = {
    default: 'shadow-sm',
    elevated: 'shadow-lg',
  };

  return (
    <div className={clsx(baseClasses, variants[variant], className)}>
      {children}
    </div>
  );
};

export default Card;