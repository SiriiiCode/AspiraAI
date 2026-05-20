"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { IntroCard } from "@/components/IntroCard";
import { LoadingScreen } from "@/components/LoadingScreen";
import { QuestionCard } from "@/components/QuestionCard";
import { ResultCard } from "@/components/ResultCard";
import { questions } from "@/data/questions";
import { scoreAnswers } from "@/utils/scoring";

type Stage = "intro" | "questions" | "loading" | "result";

export default function TechPage() {
  const [stage, setStage] = useState<Stage>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const result = useMemo(() => scoreAnswers(answers), [answers]);

  function begin() {
    setStage("questions");
  }

  function selectOption(optionId: string) {
    const nextAnswers = [...answers, optionId];
    setAnswers(nextAnswers);

    if (questionIndex === questions.length - 1) {
      setStage("loading");
      window.setTimeout(() => setStage("result"), 2300);
      return;
    }

    setQuestionIndex((current) => current + 1);
  }

  function restart() {
    setAnswers([]);
    setQuestionIndex(0);
    setStage("intro");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <AnimatedBackdrop matrix={stage === "result" && result.profile.theme.matrix} />
      <AnimatePresence mode="wait">
        {stage === "intro" && <IntroCard key="intro" onBegin={begin} />}
        {stage === "questions" && (
          <QuestionCard
            key={questions[questionIndex].id}
            question={questions[questionIndex]}
            index={questionIndex}
            total={questions.length}
            onSelect={selectOption}
          />
        )}
        {stage === "loading" && <LoadingScreen key="loading" />}
        {stage === "result" && <ResultCard key="result" result={result} answers={answers} onRestart={restart} />}
      </AnimatePresence>
    </main>
  );
}
