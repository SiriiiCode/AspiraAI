"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61) % 100}%`,
  size: 2 + (index % 4),
  delay: (index % 9) * 0.35,
  duration: 5 + (index % 7)
}));

export function AnimatedBackdrop({ matrix = false }: { matrix?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05040b]">
      <motion.div
        className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ x: [0, 120, 30], y: [0, 80, 20], scale: [1, 1.18, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10rem] top-24 h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/20 blur-3xl"
        animate={{ x: [0, -110, -20], y: [0, 70, 0], scale: [1, 0.9, 1.12] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-14rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-emerald-400/14 blur-3xl"
        animate={{ x: [0, 90, -30], y: [0, -70, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="noise absolute inset-0 opacity-[0.05]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      {matrix && (
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(180deg,transparent,rgba(74,222,128,0.22),transparent)] [background-size:100%_220px] animate-pulse" />
      )}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/70 shadow-[0_0_18px_rgba(125,240,255,0.9)]"
          style={{
            left: particle.left,
            top: particle.top,
            height: particle.size,
            width: particle.size
          }}
          animate={{ opacity: [0.15, 0.95, 0.2], y: [0, -28, 0], scale: [1, 1.8, 1] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
