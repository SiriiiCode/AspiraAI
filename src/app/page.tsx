"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Sparkles, Zap } from "lucide-react";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { GlowingOrb } from "@/components/GlowingOrb";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AnimatedBackdrop />
      <section className="mx-auto grid min-h-screen w-full max-w-7xl items-center px-5 py-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.07] px-4 py-2 text-sm text-cyan-100/78 backdrop-blur-xl">
              <Sparkles size={16} />
              AI mentor for your CS identity
            </div>
            <h1 className="glow-text text-6xl font-black tracking-tight text-white sm:text-8xl lg:text-9xl">
              AspiraAI
            </h1>
            <p className="mt-6 max-w-2xl text-2xl font-medium leading-tight text-white/88 sm:text-4xl">
              Find the tech path that actually fits YOU.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
              A cinematic self-discovery flow for computer science students who want a path that matches their mind,
              ambition, energy, and dream lifestyle.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.div whileHover={{ scale: 1.04, y: -3 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/tech"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-base font-bold text-slate-950 shadow-[0_0_44px_rgba(103,232,249,0.55)] transition hover:bg-cyan-100"
                >
                  Start Discovery
                  <ArrowRight size={19} className="transition group-hover:translate-x-1" />
                </Link>
              </motion.div>
              <div className="flex items-center gap-3 text-sm text-white/45">
                <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,0.9)]" />
                No boring form energy detected
              </div>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          >
            <GlowingOrb />
            <div className="glass mt-2 rounded-[2rem] p-5">
              <div className="grid gap-3">
                {[
                  { icon: BrainCircuit, title: "Trait scan", text: "logic, creativity, curiosity, systems thinking" },
                  { icon: Zap, title: "Domain match", text: "AI/ML, Cybersecurity, Data Science, Web, UI/UX, DevOps" },
                  { icon: Sparkles, title: "Future path", text: "personalized simulation and roadmap timeline" }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="rounded-3xl border border-white/10 bg-white/[0.06] p-4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + index * 0.12 }}
                  >
                    <div className="flex gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-cyan-300/12 text-cyan-100">
                        <item.icon size={19} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-sm leading-6 text-white/50">{item.text}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
