"use client";

import { motion } from "framer-motion";
import { GlowingOrb } from "./GlowingOrb";

export function LoadingScreen() {
  return (
    <motion.section
      className="grid min-h-screen place-items-center px-5 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div>
        <GlowingOrb />
        <motion.h1
          className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-5xl"
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          Analyzing your tech identity...
        </motion.h1>
        <div className="mx-auto mt-7 flex max-w-md justify-center gap-2">
          {[0, 1, 2, 3, 4].map((item) => (
            <motion.span
              key={item}
              className="h-2 w-12 rounded-full bg-cyan-200/70"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -8, 0] }}
              transition={{ duration: 1.2, delay: item * 0.12, repeat: Infinity }}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
