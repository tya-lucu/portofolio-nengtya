import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 360, mass: 0.4 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, isVisible, shouldReduceMotion]);

  if (!enabled || !isVisible) return null;

  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-[60] hidden lg:block">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHoveringInteractive ? 1.55 : 1,
          opacity: isHoveringInteractive ? 0.85 : 0.55,
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="h-8 w-8 rounded-full border border-[#34445C]/30 bg-gradient-to-br from-[#F8C8DC]/25 to-[#B9DDF5]/25 backdrop-blur-[1px] dark:border-[#B9DDF5]/40"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#34445C] dark:bg-[#F8C8DC]"
      />
    </div>
  );
}
