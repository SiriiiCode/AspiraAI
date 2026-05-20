"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Clock3,
  Compass,
  ExternalLink,
  Rocket,
  Sparkles,
  Wrench
} from "lucide-react";
import type { Result } from "@/utils/scoring";
import type { AiReport } from "@/types/aiReport";
import { GlowingOrb } from "./GlowingOrb";

const traitLabels: Record<string, string> = {
  logic: "logic",
  creativity: "creativity",
  curiosity: "curiosity",
  persistence: "persistence",
  visualThinking: "visual thinking",
  systemsThinking: "systems thinking",
  analytics: "analytics",
  communication: "communication"
};

export function ResultCard({
  result,
  answers,
  onRestart
}: {
  result: Result;
  answers: string[];
  onRestart: () => void;
}) {
  const profile = result.profile;
  const [aiReport, setAiReport] = useState<AiReport | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadAiReport() {
      setIsAiLoading(true);

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ answers })
        });
        const report = (await response.json()) as AiReport;

        if (isMounted) {
          setAiReport(report);
        }
      } catch {
        if (isMounted) {
          setAiReport(null);
        }
      } finally {
        if (isMounted) {
          setIsAiLoading(false);
        }
      }
    }

    loadAiReport();

    return () => {
      isMounted = false;
    };
  }, [answers]);

  return (
    <motion.section
      className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="grid items-center gap-8 py-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <GlowingOrb accent={profile.theme.accent} />
          <motion.div
            className="mt-8 rounded-[2rem] border border-white/12 bg-black/25 p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="mb-3 flex items-center gap-2 text-sm text-white/55">
              <Sparkles size={16} />
              Compatibility lock
            </div>
            <div className="text-6xl font-black tracking-tight text-white">{result.compatibility}%</div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${profile.theme.from} ${profile.theme.via} ${profile.theme.to}`}
                initial={{ width: 0 }}
                animate={{ width: `${result.compatibility}%` }}
                transition={{ delay: 0.35, duration: 1.1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="glass rounded-[2rem] p-6 sm:p-8"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100/70">Result reveal</p>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
            You&apos;re Built for{" "}
            <span className={`bg-gradient-to-r ${profile.theme.from} ${profile.theme.via} ${profile.theme.to} bg-clip-text text-transparent`}>
              {profile.title}
            </span>
          </h1>
          <p className="mt-4 text-lg leading-8 text-white/68">{profile.explanation}</p>
          <p className="mt-3 text-sm text-white/45">{profile.subtitle}</p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {result.topTraits.map((trait) => (
              <div key={trait} className="rounded-3xl border border-white/12 bg-white/[0.06] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/38">core trait</p>
                <p className="mt-2 font-semibold text-white">{traitLabels[trait]}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-3xl border border-white/12 bg-black/20 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-white/38">best-fit roles</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.roles.map((role) => (
                <span key={role} className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-sm text-white/72">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-4 pb-8 lg:grid-cols-3">
        <motion.div
          className="rounded-[2rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <BadgeCheck className="mb-5 text-cyan-200" />
          <h2 className="text-2xl font-semibold">Personality Insights</h2>
          <ul className="mt-4 space-y-3 text-white/65">
            {profile.strengths.map((strength) => (
              <li key={strength} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-200" />
                {strength}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="rounded-[2rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          <Compass className="mb-5 text-fuchsia-200" />
          <h2 className="text-2xl font-semibold">Hidden Superpower</h2>
          <p className="mt-4 leading-7 text-white/65">{profile.hiddenSuperpower}</p>
        </motion.div>

        <motion.div
          className="rounded-[2rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.16 }}
        >
          <Rocket className="mb-5 text-emerald-200" />
          <h2 className="text-2xl font-semibold">Future Simulation</h2>
          <p className="mt-4 leading-7 text-white/65">{profile.futureSimulation}</p>
        </motion.div>
      </div>

      <motion.div
        className="glass mb-8 rounded-[2rem] p-6 sm:p-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-100/60">
              {aiReport?.source === "groq" ||
              aiReport?.source === "openrouter" ||
              aiReport?.source === "gemini" ||
              aiReport?.source === "openai"
                ? "Live AI mentor report"
                : "AI mentor layer"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold">Aspira&apos;s personalized read</h2>
          </div>
          <div className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm text-white/52">
            {isAiLoading
              ? "Generating..."
              : aiReport?.source === "groq"
                ? "Groq connected"
                : aiReport?.source === "openrouter"
                ? "OpenRouter connected"
                : aiReport?.source === "gemini"
                ? "Gemini connected"
                : aiReport?.source === "openai"
                  ? "OpenAI connected"
                  : "Local fallback"}
          </div>
        </div>

        {isAiLoading && (
          <div className="grid gap-3 md:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <motion.div
                key={item}
                className="h-32 rounded-3xl bg-white/[0.07]"
                animate={{ opacity: [0.35, 0.8, 0.35] }}
                transition={{ duration: 1.2, delay: item * 0.12, repeat: Infinity }}
              />
            ))}
          </div>
        )}

        {!isAiLoading && aiReport && (
          <div>
            <p className="max-w-4xl text-lg leading-8 text-white/72">{aiReport.mentorNote}</p>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {[
                ["Why this fits", aiReport.whyThisFits],
                ["Watch out for", aiReport.watchOutFor],
                ["Next 30 days", aiReport.next30Days]
              ].map(([title, items]) => (
                <div key={title as string} className="rounded-3xl border border-white/12 bg-black/22 p-5">
                  <h3 className="font-semibold text-white">{title as string}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-white/60">
                    {(items as string[]).map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-200" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/12 bg-white/[0.055] p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-white/38">Project challenge</p>
                <p className="mt-3 leading-7 text-white/72">{aiReport.projectChallenge}</p>
              </div>
              <div className="rounded-3xl border border-white/12 bg-white/[0.055] p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-white/38">Confidence note</p>
                <p className="mt-3 leading-7 text-white/72">{aiReport.confidenceNote}</p>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      <div className="grid gap-4 pb-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          className="glass rounded-[2rem] p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-300/12 text-emerald-200">
              <BriefcaseBusiness size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/38">Career forecast</p>
              <h2 className="text-3xl font-semibold">Salary, companies, and lifestyle</h2>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/12 bg-black/22 p-5">
              <p className="text-sm text-white/45">Expected salary in India</p>
              <p className="mt-2 text-lg font-semibold leading-7 text-white">{profile.salary.india}</p>
            </div>
            <div className="rounded-3xl border border-white/12 bg-black/22 p-5">
              <p className="text-sm text-white/45">Global estimate</p>
              <p className="mt-2 text-lg font-semibold leading-7 text-white">{profile.salary.global}</p>
            </div>
          </div>

          <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm leading-6 text-white/52">
            {profile.salary.note}
          </p>

          <div className="mt-5 rounded-3xl border border-white/12 bg-black/18 p-5">
            <div className="mb-3 flex items-center gap-2 text-white/72">
              <Building2 size={18} />
              <p className="font-semibold">Companies to aim for</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.companies.map((company) => (
                <span key={company} className="rounded-full bg-white/[0.075] px-3 py-1.5 text-sm text-white/62">
                  {company}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-5 leading-7 text-white/62">{profile.lifestyle}</p>
        </motion.div>

        <motion.div
          className="glass rounded-[2rem] p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-300/12 text-cyan-200">
              <Clock3 size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/38">Time required</p>
              <h2 className="text-3xl font-semibold">Realistic learning arc</h2>
            </div>
          </div>
          <div className="space-y-3">
            {[
              ["Foundation", profile.timeRequired.foundation],
              ["Job-ready", profile.timeRequired.jobReady],
              ["Portfolio", profile.timeRequired.portfolio]
            ].map(([label, text]) => (
              <div key={label} className="rounded-3xl border border-white/12 bg-black/22 p-5">
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="mt-2 text-sm leading-6 text-white/58">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="glass rounded-[2rem] p-6 sm:p-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/40">Roadmap timeline</p>
            <h2 className="mt-2 text-3xl font-semibold">Your next evolution path</h2>
          </div>
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full border border-white/16 px-5 py-3 text-sm font-semibold text-white/76 transition hover:border-cyan-200/50 hover:bg-white/10"
          >
            Retake discovery
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-6">
          {profile.roadmap.map((step, index) => (
            <motion.div
              key={step}
              className="relative rounded-3xl border border-white/12 bg-black/24 p-4"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-bold text-slate-950">
                  {index + 1}
                </span>
                <ArrowRight size={16} className="hidden text-white/28 md:block" />
              </div>
              <p className="text-sm font-semibold leading-6 text-white/82">{step}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-4 py-8 lg:grid-cols-2">
        <motion.div
          className="rounded-[2rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-6 flex items-center gap-3">
            <BookOpen className="text-cyan-200" />
            <h2 className="text-3xl font-semibold">Resources to learn</h2>
          </div>
          <div className="grid gap-3">
            {profile.resources.map((resource) => (
              <a
                key={resource.name}
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-white/12 bg-black/22 p-5 transition hover:border-cyan-200/40 hover:bg-white/[0.09]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{resource.name}</p>
                    <p className="mt-1 text-sm text-white/45">{resource.type}</p>
                  </div>
                  <ExternalLink className="shrink-0 text-white/35 transition group-hover:text-cyan-200" size={18} />
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="rounded-[2rem] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <Wrench className="text-fuchsia-200" />
            <h2 className="text-3xl font-semibold">Portfolio builder</h2>
          </div>
          <p className="mb-4 text-sm uppercase tracking-[0.22em] text-white/38">Project ideas</p>
          <div className="grid gap-2">
            {profile.projects.map((project) => (
              <div key={project} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white/68">
                {project}
              </div>
            ))}
          </div>
          <p className="mb-4 mt-7 text-sm uppercase tracking-[0.22em] text-white/38">Tools to learn</p>
          <div className="flex flex-wrap gap-2">
            {profile.tools.map((tool) => (
              <span key={tool} className="rounded-full border border-white/12 bg-white/[0.07] px-3 py-1.5 text-sm text-white/62">
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
