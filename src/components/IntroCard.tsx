"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { GlowingOrb } from "./GlowingOrb";

const introText = `Hey mate 👋

I’m Aspira.

I know tech can feel overwhelming sometimes 😭

AI, cybersecurity, cloud, web dev, data science…
everyone says different things.

But the best domain isn’t the most hyped one —
it’s the one that matches YOU.

So I’m gonna understand:
• how you think
• what excites you
• what drains you
• your strengths
• your dream lifestyle

And then I’ll help you discover your ideal tech path 🚀`;

export function IntroCard({ onBegin }: { onBegin: () => void }) {
  return (
    <motion.section
      className="mx-auto grid min-h-screen w-full max-w-6xl place-items-center px-5 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="grid w-full items-center gap-8 lg:grid-cols-[0.78fr_1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <GlowingOrb />
        </motion.div>
        <motion.div
          className="glass rounded-[2rem] p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: "easeOut" }}
        >
          <div className="mb-5 flex items-center gap-3 text-sm font-medium text-cyan-100">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-cyan-200">
              <Sparkles size={18} />
            </span>
            Aspira is online
          </div>
          <p className="whitespace-pre-line text-lg leading-relaxed text-white/88 sm:text-xl">{introText}</p>
          <motion.button
            type="button"
            onClick={onBegin}
            className="mt-8 rounded-full bg-white px-7 py-4 font-semibold text-slate-950 shadow-[0_0_34px_rgba(103,232,249,0.55)] transition hover:bg-cyan-100"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Let&apos;s Begin 🚀
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
