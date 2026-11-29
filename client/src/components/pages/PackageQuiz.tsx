"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { cn } from "@/lib/cn";
import {
  QUIZ_QUESTIONS,
  QUIZ_RESULT_COPY,
  getQuizRecommendation,
} from "@/lib/package-quiz";
import type { ServicePackage } from "@/lib/types";

export function PackageQuiz({
  packages,
}: {
  packages: ServicePackage[];
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [complete, setComplete] = useState(false);

  const question = QUIZ_QUESTIONS[step];
  const selectedOption = answers[question.id];
  const recommendation = getQuizRecommendation(answers);
  const recommendedPackage = packages.find(
    (service) => service.code === recommendation.code,
  );
  const resultCopy = QUIZ_RESULT_COPY[recommendation.code];
  const progress = complete
    ? 100
    : Math.round((step / QUIZ_QUESTIONS.length) * 100);

  function chooseOption(optionId: string): void {
    setAnswers((current) => ({
      ...current,
      [question.id]: optionId,
    }));
  }

  function goNext(): void {
    if (!selectedOption) return;

    if (step === QUIZ_QUESTIONS.length - 1) {
      setComplete(true);
      return;
    }

    setStep((current) => current + 1);
  }

  function goBack(): void {
    setStep((current) => Math.max(0, current - 1));
  }

  function restart(): void {
    setAnswers({});
    setStep(0);
    setComplete(false);
  }

  return (
    <div className="bg-ink p-5 text-white sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <p className="mono-label flex items-center gap-3 text-white/55">
          <span className="h-1.5 w-1.5 bg-lime" />
          {complete ? "Rekomendasi / Selesai" : "Kuis Paket / Berjalan"}
        </p>
        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
          {complete
            ? "05 / 05"
            : `${String(step + 1).padStart(2, "0")} / 05`}
        </p>
      </div>

      <div className="mt-4 h-px w-full bg-white/15">
        <motion.div
          className="h-px bg-lime"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {complete ? (
          <motion.div
            key="quiz-result"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            aria-live="polite"
          >
            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
              Paket yang paling sesuai
            </p>

            <div className="mt-4 flex flex-wrap items-start justify-between gap-5">
              <div className="min-w-0">
                <span className="font-mono text-[clamp(2.4rem,4vw,3.4rem)] font-medium leading-[1] tracking-[-0.05em] text-lime">
                  {recommendation.code}
                </span>
                <h2 className="mt-2 max-w-[22ch] text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
                  {recommendedPackage?.name ?? resultCopy.title}
                </h2>
              </div>
              <span className="border border-lime/30 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
                Rekomendasi
              </span>
            </div>

            <p className="mt-5 max-w-xl text-[13px] leading-[1.75] text-white/65 text-pretty">
              {resultCopy.reason}
            </p>

            {recommendedPackage ? (
              <div className="mt-6 grid gap-4 border-y border-white/15 py-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                    Mulai dari
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-white/85">
                    {recommendedPackage.startingPrice}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                    Estimasi waktu
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-white/85">
                    {recommendedPackage.deliveryTime}
                  </p>
                </div>
              </div>
            ) : null}

            {recommendedPackage ? (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {recommendedPackage.features.slice(0, 4).map((feature) => (
                  <li
                    key={feature}
                    className="flex min-w-0 items-start gap-2.5 text-[12px] leading-[1.55] text-white/65"
                  >
                    <Check
                      size={11}
                      strokeWidth={2.5}
                      className="mt-[3px] shrink-0 text-lime"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{feature}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <p className="mt-6 max-w-xl border-l border-lime/40 pl-3 text-[12px] leading-[1.7] text-white/55">
              {resultCopy.nextStep}
            </p>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-2 self-start font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 transition-colors hover:text-white"
              >
                <RotateCcw size={11} aria-hidden="true" />
                Ulangi kuis
              </button>
              <EditorialButton
                href={`/start?package=${recommendation.code}&source=pilih-paket`}
                variant="lime"
                size="lg"
                className="w-full sm:w-auto"
              >
                Lanjut dengan Paket Ini
              </EditorialButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`quiz-step-${step}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          >
            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
              Pertanyaan {String(step + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-3 max-w-[24ch] text-[clamp(1.55rem,3vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
              {question.prompt}
            </h2>
            <p className="mt-3 max-w-lg text-[12px] leading-[1.65] text-white/50">
              {question.helper}
            </p>

            <div className="mt-6 grid gap-2.5">
              {question.options.map((option) => {
                const isActive = selectedOption === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => chooseOption(option.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "flex items-start gap-4 border p-4 text-left transition-colors",
                      isActive
                        ? "border-lime/70 bg-lime/[0.07]"
                        : "border-white/15 hover:border-white/40",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors",
                        isActive
                          ? "border-lime bg-lime text-ink"
                          : "border-white/25 text-transparent",
                      )}
                    >
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-[13px] font-medium leading-[1.4]",
                          isActive ? "text-lime" : "text-white/85",
                        )}
                      >
                        {option.label}
                      </span>
                      <span className="mt-1 block text-[11px] leading-[1.55] text-white/45">
                        {option.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-25"
              >
                <ArrowLeft size={12} aria-hidden="true" />
                Kembali
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={!selectedOption}
                className="inline-flex items-center gap-2 border border-lime bg-lime px-5 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-white hover:bg-white disabled:pointer-events-none disabled:opacity-30"
              >
                {step === QUIZ_QUESTIONS.length - 1
                  ? "Lihat Rekomendasi"
                  : "Pertanyaan Berikutnya"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
