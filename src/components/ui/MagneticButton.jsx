import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

const MagneticButton = ({
  children,
  to,
  href,
  onClick,
  variant = 'pine',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  ...rest
}) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const variants = {
    pine:
      'bg-[#1E352F] text-[#FBF9F5] hover:bg-[#152622] shadow-[0_8px_24px_rgba(30,53,47,0.2)]',
    terracotta:
      'bg-[#B85334] text-white hover:bg-[#9D4327] shadow-[0_8px_24px_rgba(184,83,52,0.25)]',
    cream:
      'bg-[#FBF9F5] text-[#17211E] hover:bg-white shadow-[0_8px_24px_rgba(23,33,30,0.12)]',
    outline:
      'bg-white/80 text-[#17211E] border border-[#17211E]/22 hover:border-[#B85334] hover:text-[#B85334] backdrop-blur-sm',
    outlineLight:
      'bg-white/10 text-[#FBF9F5] border border-white/35 hover:bg-white/20 backdrop-blur-sm',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-[0.1em]',
    md: 'px-6 py-3 text-xs tracking-[0.12em]',
    lg: 'px-7 py-3.5 text-xs sm:text-sm tracking-[0.12em]',
  };

  const baseClasses = cn(
    'group relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold uppercase transition-all duration-300 select-none overflow-hidden',
    variants[variant] || variants.pine,
    sizes[size] || sizes.md,
    disabled && 'opacity-45 pointer-events-none',
    className
  );

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 0.45s cubic-bezier(0.22,1,0.36,1)'
        : 'transform 0.1s linear',
  };

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (to && !disabled) {
    return (
      <Link
        ref={ref}
        to={to}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        style={style}
        className={baseClasses}
        {...rest}
      >
        {inner}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a
        ref={ref}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        style={style}
        className={baseClasses}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={style}
      className={baseClasses}
      {...rest}
    >
      {inner}
    </button>
  );
};

export default MagneticButton;
