import { Button } from 'antd';
import React from 'react';
import PropTypes from 'prop-types';

// Button variants with Tailwind CSS
const variantClasses = {
  primary:
    'bg-[var(--primary)] text-white border-[var(--border)] hover:bg-[var(--primary-hover)]',
  secondary: 'bg-[var(--secondary)] text-white hover:opacity-90',
  outline:
    'bg-transparent border-2 border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)]',
  ghost: 'bg-transparent text-[var(--primary)] hover:bg-[var(--muted)]',
};

const sizeClasses = {
  small: 'px-3 py-1 text-sm',
  medium: 'px-4 py-2 text-base',
  large: 'px-6 py-3 text-lg',
};

export const StyledButton = ({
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

StyledButton.propTypes = {
  variant: PropTypes.oneOf(Object.keys(variantClasses)),
  size: PropTypes.oneOf(Object.keys(sizeClasses)),
  className: PropTypes.string,
  children: PropTypes.node,
  type: PropTypes.string,
};

export const IconButton = ({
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

IconButton.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
  type: PropTypes.string,
};

export default StyledButton;
