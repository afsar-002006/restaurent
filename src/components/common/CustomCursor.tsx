import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const { isLight } = useTheme();

  // Springs for buttery smooth cursor physics
  const cursorX = useSpring(0, { damping: 25, stiffness: 250 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 250 });
  const ringX = useSpring(0, { damping: 18, stiffness: 140 });
  const ringY = useSpring(0, { damping: 18, stiffness: 140 });

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const checkEnabled = () => pointerQuery.matches && !motionQuery.matches;
    const enabled = checkEnabled();
    setIsEnabled(enabled);

    const handleChange = () => setIsEnabled(checkEnabled());
    pointerQuery.addEventListener('change', handleChange);
    motionQuery.addEventListener('change', handleChange);

    if (!enabled) {
      return () => {
        pointerQuery.removeEventListener('change', handleChange);
        motionQuery.removeEventListener('change', handleChange);
      };
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive = target.closest('a, button, input, select, textarea, [role="button"], [role="switch"], .interactive-cursor');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousemove', handleElementHover);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      pointerQuery.removeEventListener('change', handleChange);
      motionQuery.removeEventListener('change', handleChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', handleElementHover);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, ringX, ringY, isVisible]);

  if (!isEnabled || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Precision Center Dot */}
      <motion.div
        className={`fixed top-0 left-0 w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ${
          isLight
            ? 'bg-[#1C1712] shadow-[0_0_8px_rgba(166,130,63,0.65)]'
            : 'bg-[#F5F0E8] shadow-[0_0_8px_rgba(198,166,107,0.8)]'
        }`}
        style={{
          x: cursorX,
          y: cursorY,
          scale: isHovering ? 0.5 : 1,
          opacity: 0.95
        }}
      />

      {/* Trailing Luxury Champagne Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border -translate-x-1/2 -translate-y-1/2"
        style={{
          x: ringX,
          y: ringY,
          width: isHovering ? 56 : 32,
          height: isHovering ? 56 : 32,
          backgroundColor: isHovering
            ? isLight
              ? 'rgba(166, 130, 63, 0.12)'
              : 'rgba(198, 166, 107, 0.08)'
            : 'transparent',
          borderColor: isHovering
            ? isLight
              ? 'rgba(143, 109, 46, 0.95)'
              : 'rgba(224, 199, 152, 0.9)'
            : isLight
              ? 'rgba(166, 130, 63, 0.55)'
              : 'rgba(198, 166, 107, 0.45)',
          boxShadow: isHovering ? '0 0 20px rgba(198, 166, 107, 0.25)' : 'none'
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
      />
    </div>
  );
}
