"use client";

import { motion } from "framer-motion";
import { BrainCircuit, ChevronRight } from "lucide-react";
import type { Question } from "@/data/questions";
import { ProgressBar } from "./ProgressBar";

export function QuestionCard({
  question,
  index,
  total,
  onSelect
}: {
  question: Question;
  index: number;
  total: number;
  onSelect: (optionId: string) => void;
}) {
  return (
    <motion.section
      className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-5 py-10"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -28 }}
      transition={{ duration: 0.45 }}
    >
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between text-sm text-white/55">
          <span>Signal scan {index + 1}/{total}</span>
          <span>{Math.round(((index + 1) / total) * 100)}%</span>
        </div>
        <ProgressBar value={((index + 1) / total) * 100} />
      </div>

      <div className="glass rounded-[2rem] p-5 sm:p-8">
        <div className="mb-6 flex items-start gap-4">
          <div className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-cyan-300/15 text-cyan-200 shadow-[0_0_24px_rgba(103,232,249,0.24)]">
            <BrainCircuit size={22} />
          </div>
          <div>
            <motion.h1
              className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
            >
              {question.prompt}
            </motion.h1>
            <motion.p
              className="mt-3 max-w-2xl text-base leading-7 text-white/62 sm:text-lg"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
            >
              {question.whisper}
            </motion.p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => (
            <motion.button
              type="button"
              key={option.id}
              onClick={() => onSelect(option.id)}
              className="group min-h-36 rounded-3xl border border-white/12 bg-white/[0.065] p-5 text-left transition hover:border-cyan-200/45 hover:bg-white/[0.12] hover:shadow-[0_0_32px_rgba(103,232,249,0.18)]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 + optionIndex * 0.08 }}
              whileHover={{ y: -5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <p className="text-lg font-semibold leading-snug text-white">{option.label}</p>
                  <p className="mt-2 text-sm text-cyan-100/58">{option.vibe}</p>
                </div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/38">
                  choose instinct
                  <ChevronRight className="transition group-hover:translate-x-1 group-hover:text-cyan-200" size={18} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
