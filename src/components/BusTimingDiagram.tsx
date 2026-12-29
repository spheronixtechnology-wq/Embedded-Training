"use client";

import { useState } from "react";

type BusType = "UART" | "SPI" | "I2C";

const BUS_INFO: Record<BusType, { summary: string; lines: { name: string; color: string; path: string }[]; specs: string[] }> = {
  UART: {
    summary: "Asynchronous 8N1 frame (Start bit LOW, 8 data bits LSB-first, Stop bit HIGH) — no shared clock wire.",
    lines: [
      {
        name: "TX",
        color: "#147BFF",
        path: "M 0 18 L 40 18 L 40 46 L 85 46 L 85 18 L 130 18 L 130 46 L 220 46 L 220 18 L 310 18 L 310 46 L 355 46 L 355 18 L 440 18",
      },
    ],
    specs: ["2 wires (TX/RX + GND)", "Typical: 9.6 kbps – 1 Mbps", "Point-to-point full duplex"],
  },
  SPI: {
    summary: "Synchronous Mode 0 (CPOL=0, CPHA=0): data sampled on rising SCLK edge while CS is held LOW.",
    lines: [
      {
        name: "CS",
        color: "#F59E0B",
        path: "M 0 14 L 35 14 L 35 38 L 405 38 L 405 14 L 440 14",
      },
      {
        name: "SCLK",
        color: "#10B981",
        path: "M 0 38 L 55 38 L 55 14 L 80 14 L 80 38 L 105 38 L 105 14 L 130 14 L 130 38 L 155 38 L 155 14 L 180 14 L 180 38 L 205 38 L 205 14 L 230 14 L 230 38 L 255 38 L 255 14 L 280 14 L 280 38 L 305 38 L 305 14 L 330 14 L 330 38 L 355 38 L 355 14 L 380 14 L 380 38 L 440 38",
      },
      {
        name: "MOSI",
        color: "#147BFF",
        path: "M 0 38 L 45 38 L 50 14 L 100 14 L 105 38 L 150 38 L 155 14 L 200 14 L 205 38 L 250 38 L 255 14 L 300 14 L 305 38 L 440 38",
      },
    ],
    specs: ["4 wires (SCLK/MOSI/MISO/CS)", "Typical: 1 – 50 MHz", "Multi-slave via CS pins"],
  },
  I2C: {
    summary: "Open-drain 2-wire bus: START occurs when SDA falls while SCL is HIGH; 7-bit address followed by R/W and ACK.",
    lines: [
      {
        name: "SCL",
        color: "#10B981",
        path: "M 0 14 L 70 14 L 70 38 L 100 38 L 100 14 L 130 14 L 130 38 L 160 38 L 160 14 L 190 14 L 190 38 L 220 38 L 220 14 L 250 14 L 250 38 L 280 38 L 280 14 L 310 14 L 310 38 L 340 38 L 340 14 L 440 14",
      },
      {
        name: "SDA",
        color: "#147BFF",
        path: "M 0 14 L 42 14 L 42 38 L 122 38 L 122 14 L 182 14 L 182 38 L 242 38 L 242 14 L 302 14 L 302 38 L 388 38 L 388 14 L 440 14",
      },
    ],
    specs: ["2 wires (SDA/SCL + pull-ups)", "Typical: 100 kHz / 400 kHz", "Up to 127 addresses"],
  },
};

export default function BusTimingDiagram() {
  const [bus, setBus] = useState<BusType>("UART");
  const info = BUS_INFO[bus];

  return (
    <div className="rounded-[12px] border border-[#1E3552] bg-[#020D17] p-5 text-white sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#147BFF]">
            Interactive Bus Waveform
          </p>
          <h3 className="mt-1 text-[17px] font-bold text-white">
            Logic Analyzer Timing Visualizer
          </h3>
        </div>
        <div className="inline-flex rounded-[6px] border border-white/15 bg-[#071829] p-1">
          {(["UART", "SPI", "I2C"] as BusType[]).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setBus(type)}
              className={`rounded-[4px] px-3.5 py-1.5 font-mono text-[12px] font-bold transition-colors cursor-pointer ${
                bus === type
                  ? "bg-[#005BFF] text-white"
                  : "text-[#9FB7D6] hover:text-white"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-[13.5px] text-[#B8C9DF]">{info.summary}</p>

      <div className="mt-5 space-y-3 overflow-x-auto rounded-[8px] border border-white/10 bg-[#071829] p-4">
        {info.lines.map((line) => (
          <div key={line.name} className="flex items-center gap-3 min-w-[460px]">
            <span
              className="w-12 shrink-0 font-mono text-[12px] font-bold"
              style={{ color: line.color }}
            >
              {line.name}
            </span>
            <svg viewBox="0 0 440 54" className="h-[46px] flex-1" aria-label={`${line.name} waveform`}>
              {/* Subtle scope graticule */}
              {[55, 110, 165, 220, 275, 330, 385].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={54}
                  stroke="#FFFFFF"
                  strokeOpacity="0.07"
                  strokeDasharray="3 3"
                />
              ))}
              <path
                d={line.path}
                fill="none"
                stroke={line.color}
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {info.specs.map((spec) => (
          <span
            key={spec}
            className="rounded-[5px] border border-white/15 bg-[#071829] px-2.5 py-1 font-mono text-[11.5px] text-[#D1D5DB]"
          >
            {spec}
          </span>
        ))}
      </div>
    </div>
  );
}

