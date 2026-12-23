import React, { useRef, useState } from 'react';
import { cn } from '../../lib/utils';

/**
 * Light-first 21st.dev Spotlight Card with warm terracotta/ochre pointer sheen.
 */
const SpotlightCard = ({
  children,
  className = '',
  variant = 'light',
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
    variant === 'pine'
      ? 'rgba(233, 196, 139, 0.16)'
      : 'rgba(184, 83, 52, 0.11)';

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        'relative overflow-hidden rounded-2xl transition-all duration-300',
        variant === 'pine'
          ? 'bg-[#1E352F] border border-[#1E352F] text-[#FBF9F5] shadow-[0_18px_40px_rgba(30,53,47,0.18)]'
          : 'bg-white border border-[#17211E]/10 hover:border-[#B85334]/40 text-[#17211E] shadow-[0_6px_24px_rgba(23,33,30,0.04)] hover:shadow-[0_14px_34px_rgba(23,33,30,0.08)]',
        className
      )}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${position.x}px ${position.y}px, ${
            spotlightColor || defaultGlow
          }, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default SpotlightCard;
