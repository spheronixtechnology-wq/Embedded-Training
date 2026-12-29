"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";

interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    question: "Why must memory-mapped peripheral register pointers be qualified with volatile in C?",
    options: [
      "To make the variable read-only at compile time",
      "To prevent the compiler from caching or optimizing away hardware reads/writes",
      "To place the register inside external Flash memory",
      "To speed up interrupt response latency automatically",
    ],
    answer: 1,
    explanation:
      "Hardware registers can change outside normal program flow. volatile tells the compiler every access has an observable side effect and must be emitted.",
  },
  {
    question: "In FreeRTOS, why should you prefer a Mutex over a binary semaphore for protecting a shared SPI bus?",
    options: [
      "Mutexes use zero RAM inside the kernel",
      "Mutexes allow calls directly from hardware ISRs",
      "Mutexes support priority inheritance to prevent priority inversion",
      "Binary semaphores cannot block tasks",
    ],
    answer: 2,
    explanation:
      "When a high-priority task waits on a mutex held by a low-priority task, FreeRTOS temporarily boosts the holder's priority to minimize blocking delay.",
  },
  {
    question: "Which wired serial bus uses open-drain lines requiring external pull-up resistors?",
    options: ["SPI", "UART", "I2C", "PWM"],
    answer: 2,
    explanation:
      "I2C SDA and SCL drivers can only pull the line LOW; external pull-up resistors (typically 2.2k–4.7k on 3.3V buses) return the lines HIGH.",
  },
  {
    question: "What does setting (GPIOA_BSRR = (1UL << (5 + 16))) do on an STM32 microcontroller?",
    options: [
      "Configures PA5 as an analog input",
      "Atomically resets (sets LOW) output pin PA5",
      "Enables the AHB1 clock for GPIOA",
      "Toggles PA5 from LOW to HIGH",
    ],
    answer: 1,
    explanation:
      "Bits 16..31 of BSRR atomically reset the corresponding pin without risking read-modify-write race conditions from interrupts.",
  },
  {
    question: "Why does FreeRTOS perform Cortex-M context switches inside the PendSV exception?",
    options: [
      "PendSV runs at the highest hardware priority",
      "It defers register saving until all urgent hardware ISRs complete",
      "SysTick cannot access SRAM pointers",
      "PendSV disables the MPU automatically",
    ],
    answer: 1,
    explanation:
      "Setting PendSV to the lowest priority keeps urgent interrupt latency deterministic; the context switch executes cleanly right before returning to thread mode.",
  },
];

export default function EmbeddedQuiz() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[idx];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx < QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const recommendation =
    score <= 2
      ? { label: "Start with Embedded C Programming", href: "/courses/embedded-c-programming" }
      : score <= 4
        ? { label: "Level up with STM32 & FreeRTOS", href: "/courses/stm32-microcontroller-programming" }
        : { label: "Explore Embedded Linux or Automotive", href: "/courses/embedded-linux" };

  return (
    <div className="container-wide py-12 lg:py-16">
      <div className="mx-auto max-w-3xl rounded-[12px] border border-[#CFE0FF] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#005BFF]">
            <HelpCircle className="h-4 w-4" />
            Embedded Firmware Self-Check
          </span>
          {!finished && (
            <span className="font-mono text-[12.5px] font-bold text-[#526174]">
              Question {idx + 1} / {QUESTIONS.length}
            </span>
          )}
        </div>

        {finished ? (
          <div className="mt-6 text-center py-4">
            <p className="text-[14px] font-semibold uppercase tracking-[0.1em] text-[#005BFF]">
              Diagnostic Complete
            </p>
            <h3 className="mt-2 text-[32px] font-extrabold text-[#0B1B30]">
              You scored {score} / {QUESTIONS.length}
            </h3>
            <p className="mt-3 text-[15.5px] text-[#526174]">
              {score === QUESTIONS.length
                ? "Strong firmware instincts! You're ready for advanced RTOS, Linux BSP, or automotive tracks."
                : "Solid check-in. Pair datasheet reading with hands-on logic analyzer labs to lock these concepts down."}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={recommendation.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-6 text-[14px] font-semibold text-white hover:bg-[#0045D8]"
              >
                {recommendation.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-[#DFE6EF] bg-white px-5 text-[14px] font-semibold text-[#0B1B30] hover:border-[#005BFF] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <h3 className="text-[20px] font-bold leading-[1.35] text-[#0B1B30] sm:text-[22px]">
              {current.question}
            </h3>

            <div className="mt-5 space-y-2.5">
              {current.options.map((opt, optIdx) => {
                const isSelected = selected === optIdx;
                const isCorrect = optIdx === current.answer;
                let style = "border-[#DFE6EF] bg-[#F5F8FC] text-[#0B1B30] hover:border-[#005BFF]";
                if (selected !== null) {
                  if (isCorrect) style = "border-emerald-500 bg-emerald-50 text-emerald-900";
                  else if (isSelected) style = "border-red-400 bg-red-50 text-red-900";
                  else style = "border-[#DFE6EF] bg-[#F5F8FC] text-[#8FA5C1]";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleChoose(optIdx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[8px] border px-4 py-3.5 text-left text-[14.5px] font-medium transition-colors cursor-pointer ${style}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCorrect && (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                    )}
                    {selected !== null && isSelected && !isCorrect && (
                      <XCircle className="h-4.5 w-4.5 shrink-0 text-red-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-5 rounded-[8px] border border-[#CFE0FF] bg-[#EBF2FF] p-4 text-[14px] leading-[1.6] text-[#0B1B30]">
                <strong>Explanation:</strong> {current.explanation}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                disabled={selected === null}
                className="inline-flex h-11 items-center gap-2 rounded-[6px] bg-[#005BFF] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#0045D8] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                {idx < QUESTIONS.length - 1 ? "Next Question" : "View Score"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

