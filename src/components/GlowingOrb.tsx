"use client";

import { motion } from "framer-motion";

export function GlowingOrb({ accent = "#67e8f9" }: { accent?: string }) {
  return (
    <div className="relative mx-auto grid h-44 w-44 place-items-center sm:h-56 sm:w-56">
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ background: accent }}
        animate={{ opacity: [0.24, 0.5, 0.24], scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb-pulse relative h-32 w-32 rounded-full border border-white/25 sm:h-40 sm:w-40"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), rgba(103,232,249,0.72) 18%, rgba(111,76,255,0.58) 48%, rgba(3,7,18,0.96) 76%)",
          boxShadow: `0 0 50px ${accent}, inset 0 0 34px rgba(255,255,255,0.22)`
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-3 top-5 h-6 w-12 rounded-full bg-white/45 blur-md" />
        <div className="absolute inset-5 rounded-full border border-white/20" />
        <div className="absolute inset-10 rounded-full border border-cyan-200/30" />
      </motion.div>
      <motion.div
        className="absolute h-52 w-52 rounded-full border border-cyan-200/20 sm:h-64 sm:w-64"
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
