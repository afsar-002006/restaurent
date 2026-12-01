import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'goldOutline';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || disabled) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Subtle magnetic strength
    const deltaX = (clientX - centerX) * 0.28;
    const deltaY = (clientY - centerY) * 0.28;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = "relative inline-flex items-center justify-center transition-all duration-300 font-sans tracking-[0.18em] uppercase text-xs font-medium cursor-pointer overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed";

  const variantStyles = {
    primary: "px-7 py-3.5 bg-gradient-to-r from-[#D4AF37] via-[#E5C378] to-[#C5A059] text-[#0B0C0E] font-semibold hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] hover:scale-[1.02]",
    secondary: "px-7 py-3.5 bg-[var(--bg-surface-alt)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50 hover:bg-[var(--bg-surface-hover)]",
    goldOutline: "px-7 py-3.5 bg-transparent text-[var(--accent-gold-text)] border border-[var(--accent-gold)]/50 hover:bg-[#D4AF37]/10 hover:border-[var(--accent-gold)]"
  };

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', damping: 15, stiffness: 180, mass: 0.1 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {/* Light sheen ripple on hover */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      <span className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
    </motion.button>
  );
}
