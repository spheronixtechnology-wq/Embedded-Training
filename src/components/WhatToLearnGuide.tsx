"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, GraduationCap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

interface BranchGuide {
  id: string;
  label: string;
  headline: string;
  summary: string;
  startFirst: { title: string; slug: string; note: string }[];
  hardwareKit: string;
  targetRoles: string[];
}

const BRANCHES: BranchGuide[] = [
  {
    id: "ece",
    label: "ECE / EEE Students",
    headline: "Turn circuit theory into bare-metal firmware skill",
    summary:
      "You already know digital logic and analog fundamentals. Focus next on systems C, ARM Cortex-M registers, serial protocols, and real-time multitasking.",
    startFirst: [
      { title: "Embedded C Programming", slug: "embedded-c-programming", note: "Pointers, volatile & ISRs" },
      { title: "STM32 Microcontroller Programming", slug: "stm32-microcontroller-programming", note: "Timers, ADC, DMA & buses" },
      { title: "FreeRTOS", slug: "freertos", note: "Deterministic real-time apps" },
    ],
    hardwareKit: "STM32 Nucleo-F446RE, ST-Link debugger, 8-ch logic analyzer, SPI/I2C sensors",
    targetRoles: ["Firmware Developer", "Automotive Embedded Engineer", "Embedded Testing Engineer"],
  },
  {
    id: "cse",
    label: "CSE / IT Students",
    headline: "Close the hardware gap and enter silicon-to-cloud",
    summary:
      "Your coding discipline is an advantage. Pair it quickly with practical electronics, power rails, microcontrollers, wireless IoT stacks, or Embedded Linux.",
    startFirst: [
      { title: "Basic Electronics", slug: "basic-electronics", note: "Schematics, voltage rails & probes" },
      { title: "ESP32 Development", slug: "esp32-development", note: "Dual-core ESP-IDF, Wi-Fi & BLE" },
      { title: "Embedded Linux", slug: "embedded-linux", note: "Kernel, Device Trees & Buildroot" },
    ],
    hardwareKit: "Breadboard kit, digital multimeter, ESP32-S3 DevKit, Raspberry Pi SBC",
    targetRoles: ["IoT Engineer", "Embedded Linux Engineer", "Embedded Software Engineer"],
  },
  {
    id: "mech",
    label: "Mechanical / Mechatronics",
    headline: "Control real actuators, motors, and autonomous robots",
    summary:
      "Combine physical mechanics with deterministic sensor feedback, PWM motor control, PID loops, industrial Modbus buses, and ROS 2 middleware.",
    startFirst: [
      { title: "Arduino Development", slug: "arduino-development", note: "Rapid sensor & actuator builds" },
      { title: "Robotics Development", slug: "robotics-development", note: "Encoders, PID loops & ROS 2" },
      { title: "Industrial Automation", slug: "industrial-automation", note: "4–20 mA loops & RS-485 Modbus" },
    ],
    hardwareKit: "Arduino/STM32 kit, H-bridge motor driver, encoder chassis, IMU module",
    targetRoles: ["Robotics Engineer", "Industrial Automation Engineer", "Control Systems Developer"],
  },
  {
    id: "pro",
    label: "Working Professionals",
    headline: "Deepen specialization for senior product roles",
    summary:
      "Skip introductory syntax and focus directly on production architecture, automated hardware testing, CAN-FD/UDS automotive stacks, or Edge AI deployment.",
    startFirst: [
      { title: "Embedded C++", slug: "embedded-cpp", note: "Zero-heap C++17 & RAII drivers" },
      { title: "Automotive Embedded Systems", slug: "automotive-embedded-systems", note: "CAN-FD, UDS & ISO 26262 basics" },
      { title: "Edge AI and TinyML", slug: "edge-ai-and-tinyml", note: "INT8 quantized MCU inference" },
    ],
    hardwareKit: "STM32 + CAN transceiver pair, ESP32-S3 AI kit, CI/HIL test setup",
    targetRoles: ["Senior Firmware Architect", "Automotive ECU Lead", "Embedded QA / DevOps"],
  },
];

export default function WhatToLearnGuide() {
  const [activeId, setActiveId] = useState("ece");
  const branch = BRANCHES.find((b) => b.id === activeId) ?? BRANCHES[0];

  return (
    <section className="bg-[#F5F8FC] py-20 lg:py-[92px] border-t border-[#DFE6EF]">
      <div className="container-content">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
            What You Should Learn First
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
            Recommended Starting Guide by Background
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[#526174]">
            Select your engineering branch or experience level to see the exact course order, starter kit, and career outcomes.
          </p>
        </ScrollReveal>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {BRANCHES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveId(b.id)}
              className={`inline-flex h-11 items-center gap-2 rounded-[6px] border px-5 text-[14px] font-semibold transition-all duration-200 cursor-pointer ${
                activeId === b.id
                  ? "border-[#005BFF] bg-[#005BFF] text-white shadow-sm"
                  : "border-[#DFE6EF] bg-white text-[#0B1B30] hover:border-[#005BFF]"
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              {b.label}
            </button>
          ))}
        </div>

        {/* Active Guide Panel */}
        <div className="mt-8 rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-[4px] bg-[#EBF2FF] px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0045D8]">
                {branch.label}
              </span>
              <h3 className="mt-3 text-[24px] font-extrabold leading-[1.25] text-[#0B1B30] sm:text-[26px]">
                {branch.headline}
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#526174]">
                {branch.summary}
              </p>

              <div className="mt-6 rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC] p-4">
                <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#005BFF]">
                  <Cpu className="h-4 w-4" /> Recommended Hardware Kit
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#0B1B30]">
                  {branch.hardwareKit}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#526174]">
                  Target Engineering Roles
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {branch.targetRoles.map((r) => (
                    <span
                      key={r}
                      className="rounded-[5px] border border-[#CFE0FF] bg-[#EBF2FF] px-2.5 py-1 text-[12px] font-semibold text-[#0045D8]"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#526174]">
                Recommended 3-Step Course Sequence
              </p>
              {branch.startFirst.map((course, idx) => (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC] p-5 transition-all duration-200 hover:border-[#005BFF] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#005BFF] font-mono text-[14px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-[17px] font-bold text-[#0B1B30] group-hover:text-[#005BFF]">
                        {course.title}
                      </h4>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[13.5px] text-[#526174]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#005BFF]" />
                        {course.note}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[#005BFF] transition-transform group-hover:translate-x-1" />
                </Link>
              ))}

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/course-finder"
                  className="inline-flex h-11 items-center gap-2 rounded-[6px] bg-[#005BFF] px-6 text-[14px] font-semibold text-white hover:bg-[#0045D8]"
                >
                  Take the 6-Step Course Finder
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/learning-paths"
                  className="text-[14px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
                >
                  View all 9 full roadmaps →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

