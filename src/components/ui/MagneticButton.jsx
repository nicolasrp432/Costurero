import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

/**
 * 21st.dev-inspired Magnetic Button with subtle pointer attraction and couture sheen.
 */
const MagneticButton = ({
  children,
  to,
  href,
  onClick,
  variant = 'cream',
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
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const variants = {
    cream:
      'bg-[#F4EFE6] text-[#0E0D0B] hover:bg-[#FFFFFF] shadow-[0_10px_30px_rgba(0,0,0,0.28)]',
    brass:
      'bg-[#C8A252] text-[#0E0D0B] hover:bg-[#E2C686] shadow-[0_10px_30px_rgba(200,162,82,0.26)]',
    outline:
      'bg-[#0E0D0B]/40 text-[#F4EFE6] border border-[#C8A252]/45 hover:border-[#E2C686] hover:bg-[#C8A252]/12 backdrop-blur-md',
    outlineDark:
      'bg-transparent text-[#171411] border border-[#171411]/30 hover:border-[#171411] hover:bg-[#171411] hover:text-[#F4EFE6]',
    obsidian:
      'bg-[#0E0D0B] text-[#F4EFE6] border border-[#C8A252]/30 hover:bg-[#1C1915] hover:border-[#C8A252]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-[0.14em]',
    md: 'px-6 py-3 text-xs tracking-[0.16em]',
    lg: 'px-8 py-4 text-xs sm:text-sm tracking-[0.18em]',
  };

  const baseClasses = cn(
    'group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase transition-all duration-300 select-none overflow-hidden',
    variants[variant] || variants.cream,
    sizes[size] || sizes.md,
    disabled && 'opacity-45 pointer-events-none',
    className
  );

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? 'transform 0.45s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.1s linear',
  };

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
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
