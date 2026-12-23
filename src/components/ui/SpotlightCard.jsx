import React, { useRef, useState } from 'react';
import { cn } from '../../lib/utils';

/**
 * 21st.dev-inspired Spotlight Border Card:
 * Tracks pointer position to illuminate a warm burnished-brass radial halo
 * across dark obsidian or warm linen surfaces.
 */
const SpotlightCard = ({
  children,
  className = '',
  variant = 'dark',
  spotlightColor,
  ...props
}) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const defaultGlow =
    variant === 'light'
      ? 'rgba(200, 162, 82, 0.22)'
      : 'rgba(200, 162, 82, 0.18)';

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'relative overflow-hidden rounded-2xl transition-all duration-500',
        variant === 'dark'
          ? 'bg-[#161411]/90 border border-[#C8A252]/18 hover:border-[#C8A252]/45 text-[#F4EFE6]'
          : 'bg-[#FAF6EF] border border-[#171411]/12 hover:border-[#C8A252]/60 text-[#171411]',
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${
            spotlightColor || defaultGlow
          }, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default SpotlightCard;
