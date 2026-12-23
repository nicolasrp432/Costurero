import React from 'react';
import MagneticButton from '../ui/MagneticButton';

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
    primary: 'pine',
    secondary: 'terracotta',
    outline: 'outline',
    'white-outline': 'outlineLight',
    dark: 'pine',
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
      variant={variantMap[type] || 'pine'}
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
