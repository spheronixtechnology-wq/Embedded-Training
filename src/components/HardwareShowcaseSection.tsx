import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Radio, Thermometer, CircuitBoard } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { CircuitCornerAccent } from "./CircuitAccent";

const HARDWARE_ITEMS = [
  {
    title: "ARM Cortex-M & STM32 Chips",
    category: "Silicon & Microcontrollers",
    image: "/images/stm32-board.jpg",
    description: "Learn how to read datasheets, configure timers, and write clean drivers directly for 32-bit chips.",
    specs: "32-bit LQFP • DMA • Timers • NVIC",
    href: "/courses/stm32-microcontroller-programming",
    icon: Cpu,
  },
  {
    title: "Sensors & Signal Conditioning",
    category: "Analog & Digital Sensors",
    image: "/images/sensors-chips.jpg",
    description: "Connect real temperature, motion, and audio sensors and turn raw signals into accurate readings.",
    specs: "IMU • Temp / Humidity • MEMS • ADC",
    href: "/courses/basic-electronics",
    icon: Thermometer,
  },
  {
    title: "Wireless RF & IoT Modules",
    category: "ESP32 • BLE • Wi-Fi",
    image: "/images/esp32-iot.jpg",
    description: "Send live sensor data securely over Wi-Fi, Bluetooth, and MQTT while keeping battery use low.",
    specs: "RF Shield • PCB Antenna • MQTT TLS",
    href: "/courses/esp32-development",
    icon: Radio,
  },
  {
    title: "Multi-Layer PCBs & Debug Probes",
    category: "Layout & Bus Validation",
    image: "/images/pcb-design.jpg",
    description: "Design clean circuit boards in KiCad and test real signals with oscilloscopes and debug probes.",
    specs: "4-Layer KiCad • SWD • Logic Traces",
    href: "/courses/pcb-design",
    icon: CircuitBoard,
  },
];

export default function HardwareShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-[#020D17] py-20 lg:py-[92px] text-white border-t border-white/10">
      <CircuitCornerAccent className="absolute top-0 right-0 w-[300px]" opacity={0.18} />
      <CircuitCornerAccent className="absolute bottom-0 left-0 w-[260px] rotate-180" opacity={0.14} />

      <div className="container-content relative z-10">
        <ScrollReveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#147BFF]">
              Hardware Ecosystem
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.16] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
              Real Microchips, Sensors &amp; Boards You Train On
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.6] text-[#B8C9DF]">
              Every module pairs clean embedded code directly with silicon peripherals, precision sensors, wireless RF modules, and benchtop measurement hardware.
            </p>
          </div>
          <Link
            href="/courses"
            className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-[6px] border border-[#147BFF] bg-transparent px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#005BFF]"
          >
            Explore Hardware Courses
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HARDWARE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={idx * 0.06} className="h-full">
                <Link
                  href={item.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-white/12 bg-[#071829] transition-all duration-300 hover:-translate-y-1 hover:border-[#147BFF]/70 hover:shadow-xl hover:shadow-[#005BFF]/15"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#020D17]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071829] via-transparent to-transparent opacity-70" />
                    <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#147BFF]/40 bg-[#020D17]/85 text-[#147BFF]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#7AB4FF]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 text-[17px] font-bold leading-[1.3] text-white group-hover:text-[#7AB4FF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#B8C9DF] flex-1">
                      {item.description}
                    </p>
                    <p className="mt-3 pt-3 border-t border-white/10 font-mono text-[11px] text-[#9FB7D6]">
                      {item.specs}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

