import { motion, useReducedMotion } from 'motion/react';

export function AuroraBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white transition-colors duration-500 dark:bg-[#0B1120]"
    >
      {/* Subtle base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(252,228,236,0.55),transparent_50%),radial-gradient(circle_at_top_right,rgba(220,238,255,0.6),transparent_52%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(248,200,220,0.12),transparent_50%),radial-gradient(circle_at_top_right,rgba(185,221,245,0.12),transparent_52%)]" />

      {/* Soft Pink Aurora Orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 48, -24, 0],
                y: [0, -32, 24, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-28 -top-24 h-[34rem] w-[34rem] rounded-full bg-[#F8C8DC]/50 blur-[110px] dark:bg-[#F8C8DC]/14"
      />

      {/* Soft Blue Aurora Orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -52, 28, 0],
                y: [0, 40, -20, 0],
                scale: [1, 0.95, 1.07, 1],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -right-24 top-12 h-[36rem] w-[36rem] rounded-full bg-[#B9DDF5]/55 blur-[115px] dark:bg-[#B9DDF5]/15"
      />

      {/* Lavender Mid-Page Aurora */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 36, -30, 0],
                y: [0, 28, -24, 0],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-1/3 top-[42%] h-[28rem] w-[32rem] -translate-x-1/2 rounded-full bg-[#E8DDF8]/50 blur-[120px] dark:bg-[#E8DDF8]/10"
      />

      {/* Baby Pink & Baby Blue Bottom Glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -30, 25, 0],
                y: [0, -24, 18, 0],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-32 right-1/4 h-[30rem] w-[30rem] rounded-full bg-[#DCEEFF]/55 blur-[110px] dark:bg-[#B9DDF5]/10"
      />
    </div>
  );
}
