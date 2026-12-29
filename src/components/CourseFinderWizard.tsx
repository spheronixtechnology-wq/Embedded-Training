"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { COURSES } from "@/data/courses";
import CourseCard from "./CourseCard";

interface Question {
  id: string;
  stepTitle: string;
  prompt: string;
  options: { value: string; label: string; desc: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: "background",
    stepTitle: "Educational Background",
    prompt: "Which best describes your current background?",
    options: [
      { value: "student", label: "Engineering Student", desc: "Pursuing ECE, EEE, CSE, Mechatronics, or related degree." },
      { value: "graduate", label: "Recent Graduate", desc: "Preparing for entry-level firmware or hardware roles." },
      { value: "software", label: "Software Developer", desc: "Transitioning from web, app, or backend engineering." },
      { value: "embedded", label: "Working Embedded Engineer", desc: "Upskilling into RTOS, Linux, automotive, or Edge AI." },
    ],
  },
  {
    id: "programming",
    stepTitle: "Programming Experience",
    prompt: "How comfortable are you with C programming?",
    options: [
      { value: "none", label: "Brand New to C", desc: "Little or no experience with variables, loops, or pointers." },
      { value: "basic", label: "Basic Syntax", desc: "Can read simple C code but need pointer & struct practice." },
      { value: "solid", label: "Solid C Foundations", desc: "Comfortable with pointers, bitwise operators, and structs." },
      { value: "advanced", label: "Production C / C++", desc: "Already write firmware or systems software professionally." },
    ],
  },
  {
    id: "hardware",
    stepTitle: "Hardware Experience",
    prompt: "What hardware have you worked with so far?",
    options: [
      { value: "none", label: "No Hardware Yet", desc: "Looking to start with circuits, breadboards, and meters." },
      { value: "arduino", label: "Arduino / Basic Sensors", desc: "Built starter prototypes with LEDs, motors, or OLEDs." },
      { value: "mcu", label: "STM32 / ESP32 / ARM", desc: "Used dev boards, serial buses, or hardware debuggers." },
      { value: "pcb_linux", label: "Custom PCBs or Linux SBCs", desc: "Comfortable with scopes, schematics, or Linux CLI." },
    ],
  },
  {
    id: "goal",
    stepTitle: "Career Objective",
    prompt: "What do you want to master next?",
    options: [
      { value: "firmware", label: "Bare-Metal & RTOS Firmware", desc: "STM32 drivers, ARM Cortex-M, interrupts & FreeRTOS." },
      { value: "iot", label: "Connected IoT & Wireless", desc: "ESP32, BLE, Wi-Fi, MQTT over TLS & cloud telemetry." },
      { value: "linux", label: "Embedded Linux & Robotics", desc: "Kernel drivers, Device Trees, Buildroot, or ROS 2." },
      { value: "hardware", label: "PCB Design & Automotive", desc: "KiCad 4-layer boards, CAN-FD, UDS, or industrial control." },
    ],
  },
  {
    id: "time",
    stepTitle: "Available Learning Time",
    prompt: "How much time can you commit weekly?",
    options: [
      { value: "light", label: "4–6 Hours / Week", desc: "Self-paced evening or weekend momentum." },
      { value: "moderate", label: "8–12 Hours / Week", desc: "Balanced study alongside college or full-time work." },
      { value: "intensive", label: "15+ Hours / Week", desc: "Fast-track cohort or full-time bootcamp schedule." },
    ],
  },
  {
    id: "mode",
    stepTitle: "Preferred Training Mode",
    prompt: "How would you prefer to learn?",
    options: [
      { value: "Offline", label: "Classroom Lab (Bengaluru)", desc: "Direct workbench access to scopes & hardware kits." },
      { value: "Live Online", label: "Live Online Cohort", desc: "Instructor-led remote sessions with guided kits." },
      { value: "Hybrid", label: "Hybrid Flex", desc: "Combine online lectures with scheduled lab sprints." },
    ],
  },
];

function recommendCourses(answers: Record<string, string>) {
  const scores = new Map<string, number>();
  const add = (slug: string, pts: number) => scores.set(slug, (scores.get(slug) ?? 0) + pts);

  if (answers.programming === "none") {
    add("c-programming", 5);
    add("basic-electronics", 3);
  }
  if (answers.programming === "basic") add("embedded-c-programming", 5);
  if (answers.programming === "solid" || answers.programming === "advanced") {
    add("stm32-microcontroller-programming", 4);
    add("freertos", 3);
  }

  if (answers.hardware === "none") add("basic-electronics", 4);
  if (answers.hardware === "arduino") add("embedded-c-programming", 3);
  if (answers.hardware === "mcu") add("freertos", 3);
  if (answers.hardware === "pcb_linux") add("embedded-linux", 4);

  if (answers.goal === "firmware") {
    add("stm32-microcontroller-programming", 5);
    add("arm-architecture", 4);
    add("freertos", 4);
  } else if (answers.goal === "iot") {
    add("esp32-development", 5);
    add("iot-development", 5);
    add("edge-ai-and-tinyml", 3);
  } else if (answers.goal === "linux") {
    add("embedded-linux", 5);
    add("robotics-development", 4);
  } else if (answers.goal === "hardware") {
    add("pcb-design", 5);
    add("automotive-embedded-systems", 4);
    add("industrial-automation", 3);
  }

  if (answers.time === "intensive") add("embedded-systems-master-programme", 4);
  if (answers.background === "student") add("embedded-systems-internship", 3);

  const ranked = [...COURSES].sort(
    (a, b) => (scores.get(b.slug) ?? 0) - (scores.get(a.slug) ?? 0)
  );
  return ranked.slice(0, 3);
}

export default function CourseFinderWizard() {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const current = QUESTIONS[stepIdx];
  const progress = done ? 100 : Math.round(((stepIdx + 1) / QUESTIONS.length) * 100);
  const recommended = recommendCourses(answers);

  const selectOption = (val: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: val }));
  };

  const next = () => {
    if (stepIdx < QUESTIONS.length - 1) setStepIdx((i) => i + 1);
    else setDone(true);
  };

  const restart = () => {
    setAnswers({});
    setStepIdx(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="container-content py-12 lg:py-16">
        <div className="rounded-[12px] border border-[#CFE0FF] bg-[#EBF2FF]/65 p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#005BFF]">
                <CheckCircle2 className="h-4 w-4" />
                Tailored Recommendations Ready
              </span>
              <h2 className="mt-2 text-[28px] font-extrabold text-[#0B1B30] sm:text-[34px]">
                Your Recommended Starting Track
              </h2>
              <p className="mt-1.5 text-[15.5px] text-[#526174]">
                Matched locally based on your experience, career target, and weekly schedule.
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[6px] border border-[#005BFF] bg-white px-5 text-[14px] font-semibold text-[#005BFF] hover:bg-[#005BFF] hover:text-white transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Finder
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommended.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/courses"
            className="text-[15px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
          >
            Browse all 20 training programs →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-content max-w-3xl py-12 lg:py-16">
      <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm sm:p-10">
        {/* Progress */}
        <div className="flex items-center justify-between text-[13px] font-semibold">
          <span className="text-[#005BFF]">
            Step {stepIdx + 1} of {QUESTIONS.length} • {current.stepTitle}
          </span>
          <span className="text-[#526174]">{progress}%</span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EBF2FF]">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full rounded-full bg-[#005BFF]"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="mt-8"
          >
            <h2 className="text-[24px] font-bold text-[#0B1B30] sm:text-[28px]">
              {current.prompt}
            </h2>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {current.options.map((opt) => {
                const selected = answers[current.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => selectOption(opt.value)}
                    className={`flex flex-col items-start rounded-[10px] border p-5 text-left transition-all duration-200 ${
                      selected
                        ? "border-[#005BFF] bg-[#EBF2FF] shadow-sm"
                        : "border-[#DFE6EF] bg-[#F5F8FC] hover:border-[#005BFF]/50 hover:bg-white"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-[16px] font-bold text-[#0B1B30]">
                        {opt.label}
                      </span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#005BFF] bg-[#005BFF] text-white"
                            : "border-[#B8C6D8] bg-white"
                        }`}
                      >
                        {selected && <CheckCircle2 className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-[1.5] text-[#526174]">
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-9 flex items-center justify-between border-t border-[#DFE6EF] pt-6">
          <button
            type="button"
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            disabled={stepIdx === 0}
            className="inline-flex h-11 items-center gap-2 rounded-[6px] border border-[#DFE6EF] px-5 text-[14px] font-semibold text-[#0B1B30] disabled:opacity-40 hover:border-[#005BFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <button
            type="button"
            onClick={next}
            disabled={!answers[current.id]}
            className="inline-flex h-11 items-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0045D8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {stepIdx === QUESTIONS.length - 1 ? "See My Recommendations" : "Next Step"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

