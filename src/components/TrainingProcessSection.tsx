import {
  Compass,
  Code2,
  Cpu,
  Activity,
  FolderGit2,
  Award,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const STEPS = [
  {
    step: "01",
    title: "Assess & Match",
    desc: "Benchmark your C, electronics, and debugging background to join the right starting level without wasting weeks.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Core C & Electronics",
    desc: "Build solid foundations in pointers, bitwise masks, memory maps, schematics, and power-rail safety.",
    icon: Code2,
  },
  {
    step: "03",
    title: "Hardware Lab Bench",
    desc: "Bring up real STM32, ESP32, Arduino, and Linux targets directly from reference manuals and datasheets.",
    icon: Cpu,
  },
  {
    step: "04",
    title: "Debug & Code Review",
    desc: "Capture UART/SPI/I2C waveforms on logic analyzers, triage HardFaults, and pass mentor Git PR reviews.",
    icon: Activity,
  },
  {
    step: "05",
    title: "Capstone Prototype",
    desc: "Integrate firmware, sensors, RTOS tasks, or connectivity into a documented, working hardware build.",
    icon: FolderGit2,
  },
  {
    step: "06",
    title: "Interview Prep & Cert",
    desc: "Refine your GitHub portfolio, practice datasheet & C technical drills, and earn a verifiable certificate.",
    icon: Award,
  },
];

export default function TrainingProcessSection() {
  return (
    <section className="bg-white py-20 lg:py-[92px] border-t border-[#DFE6EF]">
      <div className="container-content">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
            Our Training Process
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
            How We Turn Learners Into Firmware Engineers
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[#526174]">
            Every cohort follows a disciplined 6-stage engineering workflow modeled on how real hardware product teams operate.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.step} delay={idx * 0.05} className="h-full">
                <div className="flex h-full flex-col rounded-[12px] border border-[#DFE6EF] bg-[#F5F8FC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/45 hover:bg-white hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#005BFF] text-white shadow-xs">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[22px] font-extrabold text-[#CFE0FF]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[19px] font-bold text-[#0B1B30]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#526174]">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

