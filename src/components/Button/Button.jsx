import React from 'react';
import MagneticButton from '../ui/MagneticButton';

/**
 * Backwards-compatible Atelier Button wrapper mapped to MagneticButton.
 */
const Button = ({
  children,
  to,
  href,
  onClick,
  type = 'primary',
  size = 'medium',
  className = '',
  disabled = false,
  ...rest
}) => {
  const variantMap = {
    primary: 'cream',
    secondary: 'brass',
    outline: 'outline',
    'white-outline': 'outline',
    dark: 'obsidian',
    disabled: 'outline',
  };

  const sizeMap = {
    small: 'sm',
    medium: 'md',
    large: 'lg',
  };

  return (
    <MagneticButton
      to={to}
      href={href}
      onClick={onClick}
      variant={variantMap[type] || 'cream'}
      size={sizeMap[size] || 'md'}
      disabled={disabled || type === 'disabled'}
      className={className}
      {...rest}
    >
      {children}
    </MagneticButton>
  );
};

export default Button;
