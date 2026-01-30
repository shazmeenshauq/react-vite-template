import { Button, ButtonProps as AntButtonProps } from 'antd';
import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'large';

// Button variants with Tailwind CSS
const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--primary)] text-white border-[var(--border)] hover:bg-[var(--primary-hover)]',
  secondary: 'bg-[var(--secondary)] text-white hover:opacity-90',
  outline:
    'bg-transparent border-2 border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)]',
  ghost: 'bg-transparent text-[var(--primary)] hover:bg-[var(--muted)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  small: 'px-3 py-1 text-sm',
  medium: 'px-4 py-2 text-base',
  large: 'px-6 py-3 text-lg',
};

interface StyledButtonProps extends Omit<AntButtonProps, 'type' | 'size' | 'variant'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  children?: React.ReactNode;
}

export const StyledButton: React.FC<StyledButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  className = '',
  type = 'button',
  children,
  ...props
}) => {
  const classes = `${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.medium} ${className}`;
  return (
    <Button className={classes} htmlType={type} {...props}>
      {children}
    </Button>
  );
};

interface IconButtonProps extends Omit<AntButtonProps, 'type'> {
  className?: string;
  children?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export const IconButton: React.FC<IconButtonProps> = ({
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  return (
    <Button
      className={`border-none shadow-none bg-transparent ${className}`}
      htmlType={type}
      {...props}
    >
      {children}
    </Button>
  );
};

export default StyledButton;
