export interface CurriculumModule {
  title: string;
  duration: string;
  topics: string[];
}

export interface Course {
  slug: string;
  number: string;
  title: string;
  category:
    | "Foundations"
    | "Programming"
    | "Microcontrollers"
    | "Protocols & IoT"
    | "RTOS & Linux"
    | "Hardware & PCB"
    | "Specialization"
    | "Career Tracks";
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  durationWeeks: number;
  mode: ("Offline" | "Live Online" | "Hybrid")[];
  image: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  outcomes: string[];
  prerequisites: string[];
  hardware: string[];
  software: string[];
  curriculum: CurriculumModule[];
  assignments: string[];
  finalProject: string;
  trainer: {
    name: string;
    role: string;
    bio: string;
    experience: string;
  };
  faqs: { question: string; answer: string }[];
  featured?: boolean;
}

const DEFAULT_TRAINER = {
  name: "Senior Embedded Engineering Faculty",
  role: "Spheronix Technology Pvt. Ltd.",
  bio: "Industry practitioners specializing in ARM Cortex-M firmware, bare-metal device drivers, RTOS architecture, industrial IoT, and hardware bring-up.",
  experience: "10+ Years in Product Engineering",
};

const makeCurriculum = (topics: [string, string, string[]][]): CurriculumModule[] =>
  topics.map(([title, duration, list]) => ({ title, duration, topics: list }));

export const COURSES: Course[] = [
  {
    slug: "basic-electronics",
    number: "01",
    title: "Basic Electronics",
    category: "Foundations",
    level: "Beginner",
    duration: "4 Weeks",
    durationWeeks: 4,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/basic-electronics.jpg",
    shortDescription:
      "Build solid intuition for voltage, current, passive components, op-amps, transistors, power rails, and benchtop measurement.",
    fullDescription:
      "Before writing a single line of embedded firmware, engineers must understand the physical circuits beneath every pin. This hands-on foundation course demystifies schematics, component selection, voltage regulation, breadboard prototyping, and safe diagnostic measurement using multimeters and oscilloscopes.",
    technologies: ["Electronics", "Multimeter", "Oscilloscope", "Sensors"],
    outcomes: [
      "Read and trace real-world microcontroller schematics confidently",
      "Size pull-up/pull-down resistors, LED current limiters, and decoupling caps",
      "Debug power rail noise and switching transients with an oscilloscope",
      "Design clean breadboard prototypes with transistor drivers and op-amps",
    ],
    prerequisites: ["High-school physics fundamentals", "No prior coding required"],
    hardware: ["Digital multimeter", "Solderless breadboard kit", "Passive & active components pack", "5V/3.3V bench supply"],
    software: ["LTspice circuit simulator", "KiCad viewer"],
    curriculum: makeCurriculum([
      ["Module 1: Electrical Fundamentals & Circuits", "1 Week", ["Voltage, current, resistance & Ohm's Law", "Series/parallel networks & voltage dividers", "DC power budgets and thermal dissipation"]],
      ["Module 2: Passive Components & Semiconductors", "1 Week", ["Capacitors, inductors & RC filtering", "Diodes, Schottky protection & Zener clamps", "BJT & MOSFET switching stages"]],
      ["Module 3: Analog Conditioning & Power Supplies", "1 Week", ["Op-amp comparators and sensor amplification", "Linear LDOs vs buck converters", "Bypass capacitors and grounding hygiene"]],
      ["Module 4: Lab Instruments & Circuit Debugging", "1 Week", ["Multimeter continuity and current probes", "Oscilloscope triggering and rise-time checks", "Reading PCB schematics and datasheets"]],
    ]),
    assignments: ["Build a MOSFET-driven DC load switch", "Measure RC rise time on an oscilloscope", "Design a 3.3V regulated sensor power rail"],
    finalProject: "Analog Temperature Comparator & Regulated Dual-Rail Test Board",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Is this suitable for CS/IT students entering embedded?", answer: "Yes, it is specifically structured to close the hardware gap for software-background learners." },
    ],
  },
  {
    slug: "c-programming",
    number: "02",
    title: "C Programming",
    category: "Programming",
    level: "Beginner",
    duration: "5 Weeks",
    durationWeeks: 5,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/path-training.jpg",
    shortDescription:
      "Master pointers, memory layout, structs, bitwise operations, and modular C code engineered for systems programming.",
    fullDescription:
      "C remains the undisputed backbone of firmware and systems software. This course builds rock-solid fluency in stack vs heap memory, pointer arithmetic, function pointers, bitwise masks, file/modular architecture, and defensive coding patterns required before transitioning to bare-metal microcontrollers.",
    technologies: ["Embedded C", "GCC", "GitHub", "Debugging"],
    outcomes: [
      "Reason accurately about pointers, arrays, and memory alignment",
      "Manipulate bits, flags, and packed structs without undefined behavior",
      "Organize multi-file C projects with clean headers and Makefiles",
      "Inspect stack frames and catch memory bugs using GDB",
    ],
    prerequisites: ["Basic computer literacy", "No prior C experience needed"],
    hardware: ["Standard laptop (Windows/Linux/macOS)"],
    software: ["GCC compiler toolchain", "VS Code", "GDB debugger", "Git"],
    curriculum: makeCurriculum([
      ["Module 1: C Syntax, Types & Control Flow", "1 Week", ["Fixed-width integers (stdint.h)", "Operators, precedence & branch clarity", "Loops and modular functions"]],
      ["Module 2: Arrays, Strings & Pointers", "1.5 Weeks", ["Pointer arithmetic & const correctness", "Double pointers & safe string handling", "Common segfault & buffer overrun traps"]],
      ["Module 3: Structs, Unions & Bitwise Engineering", "1.5 Weeks", ["Struct padding, alignment & bitfields", "Bitwise masks for flag registers", "Function pointers & callback tables"]],
      ["Module 4: Memory Layout, Build Tools & Debugging", "1 Week", ["Text, data, BSS, stack & heap segments", "Header guards, static scope & Makefiles", "Stepping through crashes with GDB"]],
    ]),
    assignments: ["Implement a generic circular buffer in C", "Write a CLI packet parser using structs and CRC8", "Debug 10 broken pointer programs"],
    finalProject: "Command-Line Binary Telemetry Frame Encoder/Decoder Library",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "How does this differ from a generic college C course?", answer: "We focus exclusively on fixed-width types, bitwise manipulation, memory maps, and deterministic coding habits used in real embedded firmware." },
    ],
  },
  {
    slug: "embedded-c-programming",
    number: "03",
    title: "Embedded C Programming",
    category: "Programming",
    level: "Intermediate",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/path-labs.jpg",
    shortDescription:
      "Write deterministic register-level firmware using volatile qualifiers, state machines, interrupts, linker scripts, and MISRA-C habits.",
    fullDescription:
      "Bridge the gap between desktop C and real silicon. Learn how compiler optimization interacts with memory-mapped peripherals, how reset handlers initialize SRAM, how to architect non-blocking event-driven state machines, and how to write clean, testable hardware abstraction layers.",
    technologies: ["Embedded C", "ARM Cortex-M", "STM32", "GitHub"],
    outcomes: [
      "Access memory-mapped peripheral registers safely with volatile",
      "Read and modify startup code and linker scripts (.ld)",
      "Implement deterministic interrupt-safe ring buffers and FSMs",
      "Apply core MISRA-C safety rules to prevent subtle firmware faults",
    ],
    prerequisites: ["Solid C programming (pointers, structs, bitwise operators)"],
    hardware: ["STM32 Nucleo board or compatible Cortex-M kit", "USB cable"],
    software: ["arm-none-eabi-gcc", "STM32CubeIDE / VS Code", "OpenOCD"],
    curriculum: makeCurriculum([
      ["Module 1: Cross-Compilation & Memory Maps", "1.5 Weeks", ["Host vs target compilation pipelines", "Flash/SRAM layout, .data & .bss init", "Inspecting ELF sections with objdump/nm"]],
      ["Module 2: Register Access & Volatile Semantics", "1.5 Weeks", ["Compiler optimizations & volatile rules", "Atomic register writes (BSRR pattern)", "Struct overlays for peripheral blocks"]],
      ["Module 3: Interrupts, Concurrency & State Machines", "1.5 Weeks", ["ISR latency & critical sections", "Lock-free single-producer ring buffers", "Table-driven non-blocking FSMs"]],
      ["Module 4: Defensive Firmware & Static Analysis", "1.5 Weeks", ["MISRA-C subset essentials", "Watchdog architecture & assert hooks", "Writing portable HAL driver interfaces"]],
    ]),
    assignments: ["Write a startup-to-main blinking LED without vendor HAL", "Build an ISR-safe UART queue", "Refactor a blocking loop into an FSM"],
    finalProject: "Modular Bare-Metal Button, LED & Telemetry Controller Framework",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Will I touch linker scripts?", answer: "Yes, you will write a minimal linker script from scratch and verify section addresses in the map file." },
    ],
    featured: true,
  },
  {
    slug: "embedded-cpp",
    number: "04",
    title: "Embedded C++",
    category: "Programming",
    level: "Intermediate",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/rtos-workstation.jpg",
    shortDescription:
      "Use zero-overhead abstractions, constexpr, RAII, templates, and strong typing to build maintainable firmware without dynamic heap bloat.",
    fullDescription:
      "Modern firmware teams increasingly adopt a disciplined subset of C++17 for stronger type safety and zero-cost abstractions. This course teaches which features shine on resource-constrained Cortex-M targets and which to disable (-fno-exceptions, -fno-rtti) to keep ROM and RAM budgets predictable.",
    technologies: ["C++", "ARM Cortex-M", "STM32", "GitHub"],
    outcomes: [
      "Build type-safe register and GPIO drivers with zero runtime overhead",
      "Replace fragile macros with constexpr, enum class, and templates",
      "Eliminate heap fragmentation using static pools and RAII",
      "Measure assembly output in Compiler Explorer to verify efficiency",
    ],
    prerequisites: ["Embedded C proficiency", "Basic OOP familiarity"],
    hardware: ["STM32 or ESP32 development board"],
    software: ["arm-none-eabi-g++ (C++17)", "CMake", "VS Code"],
    curriculum: makeCurriculum([
      ["Module 1: C++ for Resource-Constrained MCUs", "1.5 Weeks", ["Embedded subset: disabling exceptions & RTTI", "Deterministic object lifetimes & placement new", "Namespace & constexpr architecture"]],
      ["Module 2: Type-Safe Hardware Drivers", "1.5 Weeks", ["RAII critical-section guards", "Template-based GPIO pin abstractions", "Strong units & enum class safety"]],
      ["Module 3: Static Containers & Concurrency", "1.5 Weeks", ["Fixed-capacity ring buffers & std::array", "Zero-allocation observer patterns", "ISR-safe C++ callback wrappers"]],
      ["Module 4: Optimization, Testing & Integration", "1.5 Weeks", ["Flash/RAM cost auditing via map files", "Interfacing C++ with FreeRTOS C APIs", "Host-side unit testing with mocks"]],
    ]),
    assignments: ["Convert a C SPI driver to zero-cost template C++", "Implement a scoped IRQ lock guard", "Benchmark C vs C++ Flash footprint"],
    finalProject: "Zero-Allocation C++17 Sensor Driver & Telemetry Library on STM32",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Does C++ bloat microcontroller Flash memory?", answer: "Not when used with static allocation, -fno-exceptions, and disciplined templates—we prove this directly on disassembly." },
    ],
  },
  {
    slug: "arduino-development",
    number: "05",
    title: "Arduino Development",
    category: "Microcontrollers",
    level: "Beginner",
    duration: "4 Weeks",
    durationWeeks: 4,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/arduino-board.jpg",
    shortDescription:
      "Fast-track hardware prototyping with digital/analog I/O, PWM motors, sensors, displays, and serial communication.",
    fullDescription:
      "Ideal for students and first-time makers looking to turn ideas into working prototypes fast. While using the familiar Arduino platform, we instill clean engineering discipline: non-blocking millis() scheduling, debouncing, proper sensor calibration, and clear wiring schematics.",
    technologies: ["Arduino", "Embedded C", "Sensors", "UART"],
    outcomes: [
      "Interface LEDs, buttons, ultrasonic, DHT/BME, and IMU sensors",
      "Control servo and DC motors reliably using PWM and driver ICs",
      "Display live telemetry on I2C OLED/LCD screens",
      "Structure non-blocking multi-task Arduino sketches cleanly",
    ],
    prerequisites: ["Basic curiosity in electronics or programming"],
    hardware: ["Arduino Uno R3/R4 kit", "Breadboard & sensor pack", "Servo & L298N motor driver", "OLED display"],
    software: ["Arduino IDE 2.x", "Serial Plotter", "Wokwi simulator"],
    curriculum: makeCurriculum([
      ["Module 1: Digital I/O & Non-Blocking Timing", "1 Week", ["Board anatomy & pin electrical limits", "Debounced buttons & LED patterns", "Replacing delay() with millis() state logic"]],
      ["Module 2: Analog Inputs, PWM & Actuators", "1 Week", ["ADC resolution & sensor smoothing filters", "PWM dimming & servo positioning", "DC motor direction/speed control"]],
      ["Module 3: Serial Buses & Displays", "1 Week", ["UART parsing & Serial Plotter diagnostics", "I2C OLED graphics & multi-device scanning", "SPI SD-card data logging basics"]],
      ["Module 4: Integrated Prototype Build", "1 Week", ["Power budgeting for portable builds", "Fault handling & clean wiring", "Capstone demonstration & documentation"]],
    ]),
    assignments: ["Build a non-blocking traffic light FSM", "Create an ultrasonic parking indicator", "Log temperature readings to CSV over serial"],
    finalProject: "Automated Smart Desk Environment Monitor & Fan Controller",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Can I transition to STM32 after this course?", answer: "Yes, this course serves as a smooth launchpad directly into Embedded C and ARM/STM32 tracks." },
    ],
  },
  {
    slug: "esp32-development",
    number: "06",
    title: "ESP32 Development",
    category: "Microcontrollers",
    level: "Intermediate",
    duration: "5 Weeks",
    durationWeeks: 5,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/esp32-iot.jpg",
    shortDescription:
      "Master dual-core ESP32 firmware with ESP-IDF, Wi-Fi, Bluetooth Low Energy, deep-sleep power optimization, and OTA updates.",
    fullDescription:
      "Move beyond hobby sketches into production-grade ESP-IDF development. Configure FreeRTOS tasks across both Xtensa/RISC-V cores, build resilient Wi-Fi/BLE stacks, tune ultra-low-power deep-sleep budgets, and ship secure over-the-air firmware updates.",
    technologies: ["ESP32", "Wi-Fi", "Bluetooth", "FreeRTOS"],
    outcomes: [
      "Build modular ESP-IDF projects using CMake and Kconfig",
      "Configure Wi-Fi Station/AP provisioning with reconnect backoff",
      "Expose custom BLE GATT services and characteristics",
      "Optimize battery runtime using deep sleep and wake stubs",
    ],
    prerequisites: ["C programming fundamentals", "Basic microcontroller concepts"],
    hardware: ["ESP32-DevKitC / ESP32-S3 board", "BME280 environmental sensor", "USB power meter (optional)"],
    software: ["ESP-IDF v5.x", "VS Code ESP-IDF extension", "nRF Connect mobile app"],
    curriculum: makeCurriculum([
      ["Module 1: ESP-IDF Architecture & Peripherals", "1 Week", ["Partition tables, NVS & logging macros", "GPIO, ADC calibration & LEDC PWM", "I2C/SPI sensor integration"]],
      ["Module 2: Dual-Core FreeRTOS on ESP32", "1 Week", ["Pinning tasks to Core 0 vs Core 1", "Watchdog timers & stack high-water marks", "Inter-task queues and event groups"]],
      ["Module 3: Wi-Fi Networking & BLE Stacks", "1.5 Weeks", ["Event loop driven Wi-Fi management", "HTTP REST & WebSocket server", "BLE GATT profiles & notifications"]],
      ["Module 4: Low Power, Security & OTA", "1.5 Weeks", ["Deep sleep, light sleep & timer wakeup", "Secure Boot & flash encryption overview", "Dual-partition OTA update workflow"]],
    ]),
    assignments: ["Store calibration structs inside NVS", "Stream live sensor metrics to a local WebSocket page", "Build a BLE environmental beacon"],
    finalProject: "Battery-Powered ESP32 Wi-Fi/BLE Air-Quality Node with OTA Updates",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Do you teach Arduino IDE or ESP-IDF?", answer: "We teach native ESP-IDF because it mirrors real commercial firmware workflows and unlocks full dual-core and security features." },
    ],
    featured: true,
  },
  {
    slug: "arm-architecture",
    number: "07",
    title: "ARM Architecture",
    category: "Microcontrollers",
    level: "Intermediate",
    duration: "5 Weeks",
    durationWeeks: 5,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/stm32-board.jpg",
    shortDescription:
      "Understand Cortex-M programmer's model, NVIC exception handling, bus matrix, Thumb-2 assembly, and fault diagnostics.",
    fullDescription:
      "Gain deep architectural clarity across the ARM Cortex-M0+/M3/M4/M7 family powering billions of modern products. Trace reset sequences, inspect MSP/PSP dual stacks, decode HardFault frames, and master SysTick, NVIC preemption, and memory protection concepts.",
    technologies: ["ARM Cortex-M", "Embedded C", "STM32", "Debugging"],
    outcomes: [
      "Trace instruction execution, pipelining, and Thumb-2 registers",
      "Configure NVIC priority grouping, tail-chaining, and sub-priorities",
      "Analyze MSP/PSP stack switching during exception entry and return",
      "Diagnose BusFault, UsageFault, and HardFault exceptions rapidly",
    ],
    prerequisites: ["C programming & basic microcontroller exposure"],
    hardware: ["ARM Cortex-M4 board (STM32 Nucleo recommended)", "ST-Link debugger"],
    software: ["STM32CubeIDE / GCC ARM", "OpenOCD & GDB"],
    curriculum: makeCurriculum([
      ["Module 1: Cortex-M Core & Memory Architecture", "1 Week", ["Core registers R0–R15 & xPSR flags", "Harvard/AHB/APB bus matrices & bit-banding", "Memory map regions & Endianness"]],
      ["Module 2: Operation Modes & Thumb-2 Assembly", "1.5 Weeks", ["Thread vs Handler mode & privilege levels", "Reading compiler-generated Thumb-2 assembly", "Inline assembly & intrinsic barriers (DMB/DSB)"]],
      ["Module 3: NVIC, SysTick & Exception Handling", "1.5 Weeks", ["Vector table layout & relocation (VTOR)", "Preemption vs sub-priority rules", "Stacking frames & EXC_RETURN values"]],
      ["Module 4: Fault Analysis & Low-Power Core States", "1 Week", ["Configurable Fault Status Registers (CFSR)", "WFI/WFE sleep-on-exit mechanisms", "MPU region basics for safety isolation"]],
    ]),
    assignments: ["Relocate the vector table to SRAM", "Trigger and decode a controlled divide-by-zero UsageFault", "Configure nested interrupts and verify latency"],
    finalProject: "Bare-Metal Cortex-M Fault Diagnostic & Bootloader Jump Utility",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Is ARM assembly required for modern jobs?", answer: "You rarely write large assembly apps, but reading disassembly and understanding stacking/barrier semantics is essential for debugging and RTOS ports." },
    ],
  },
  {
    slug: "stm32-microcontroller-programming",
    number: "08",
    title: "STM32 Microcontroller Programming",
    category: "Microcontrollers",
    level: "Intermediate",
    duration: "8 Weeks",
    durationWeeks: 8,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/stm32-board.jpg",
    shortDescription:
      "Engineer production bare-metal and HAL drivers on STM32 Cortex-M4: RCC clocks, timers, PWM, ADC, DMA, UART, SPI, and I2C.",
    fullDescription:
      "Our flagship microcontroller engineering program. Work directly from the STM32 Reference Manual and Datasheet to configure clock trees, hardware timers, multi-channel DMA pipelines, serial buses, low-power STOP modes, and clean layered firmware architecture.",
    technologies: ["STM32", "ARM Cortex-M", "Embedded C", "SPI"],
    outcomes: [
      "Write bare-metal peripheral drivers directly from STM32 reference manuals",
      "Configure PLL clock trees, timer input capture, output compare & PWM",
      "Chain ADC conversions into circular DMA buffers with minimal CPU load",
      "Debug real SPI/I2C/UART waveforms using logic analyzers and SWD",
    ],
    prerequisites: ["Embedded C programming", "Basic electronics knowledge"],
    hardware: ["STM32F446RE Nucleo or F407 Discovery", "Logic analyzer", "I2C OLED & SPI Flash modules"],
    software: ["STM32CubeIDE", "STM32CubeMX (used thoughtfully alongside bare-metal)", "PulseView"],
    curriculum: makeCurriculum([
      ["Module 1: Clock Tree, GPIO & External Interrupts", "1.5 Weeks", ["RCC, HSE/HSI & PLL math", "Bare-metal GPIO & EXTI configuration", "SWD debug tracing & ITM printf"]],
      ["Module 2: Timers, PWM & Input Capture", "1.5 Weeks", ["Prescaler & ARR frequency calculation", "Complementary PWM & dead-time basics", "Encoder mode & pulse-width capture"]],
      ["Module 3: ADC, DAC & High-Speed DMA", "2 Weeks", ["Single/scan/injected ADC channels", "DMA stream routing & FIFO bursts", "Double-buffer ping-pong acquisition"]],
      ["Module 4: Serial Drivers & Low-Power Engineering", "2 Weeks", ["UART IDLE + DMA ring buffers", "Bare-metal SPI Flash & I2C IMU drivers", "Sleep/Stop/Standby current tuning"]],
      ["Module 5: Architecture & Capstone Bring-Up", "1 Week", ["Layered BSP/HAL/App separation", "Watchdogs, RTC & backup registers", "End-to-end verification sign-off"]],
    ]),
    assignments: ["Configure 168 MHz/180 MHz system clock manually", "Measure PWM duty cycle with timer input capture", "Interface external SPI Flash with DMA"],
    finalProject: "High-Speed Multi-Sensor STM32 Data Logger with Circular DMA & OLED UI",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Bare-metal vs HAL — which do you focus on?", answer: "We build core drivers bare-metal first so you master registers, then contrast them with STM32Cube LL/HAL for rapid production maintenance." },
    ],
    featured: true,
  },
  {
    slug: "communication-protocols",
    number: "09",
    title: "Communication Protocols",
    category: "Protocols & IoT",
    level: "Intermediate",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/protocols-boards.jpg",
    shortDescription:
      "Analyze and implement UART, SPI, I2C, RS-485/Modbus, and CAN protocols down to electrical levels and logic analyzer waveforms.",
    fullDescription:
      "Reliable devices live and die on bus integrity. Explore electrical signaling, clock polarity/phase modes, pull-up resistor sizing, arbitration, CRC framing, and real oscilloscope debugging across every major wired embedded protocol.",
    technologies: ["UART", "SPI", "I2C", "CAN"],
    outcomes: [
      "Decode live UART, SPI, I2C, and CAN frames with a logic analyzer",
      "Resolve common hardware bugs: bus hang, NACK storms, reflections, baud drift",
      "Implement robust packet framing with CRC-16 and timeout recovery",
      "Design industrial RS-485 half-duplex Modbus RTU nodes",
    ],
    prerequisites: ["C programming & microcontroller GPIO basics"],
    hardware: ["2x MCU dev boards", "USB logic analyzer", "CAN & RS-485 transceivers"],
    software: ["PulseView / Sigrok", "STM32CubeIDE", "Python pyserial"],
    curriculum: makeCurriculum([
      ["Module 1: Asynchronous Serial — UART & RS-485", "1.5 Weeks", ["Framing, parity, baud error budgets", "DE/RE direction control on RS-485", "Modbus RTU register maps & CRC-16"]],
      ["Module 2: Synchronous Buses — SPI & QSPI", "1.5 Weeks", ["CPOL/CPHA modes 0–3 explained visually", "Full-duplex DMA transfers & chip-select timing", "Signal ringing and termination resistors"]],
      ["Module 3: Multi-Device I2C & SMBus", "1.5 Weeks", ["Open-drain physics & pull-up calculations", "Clock stretching, repeated START & arbitration", "Bus-stuck 9-clock recovery procedure"]],
      ["Module 4: Automotive CAN & Packet Framing", "1.5 Weeks", ["Differential signaling & bit timing", "Identifier filtering & error counters", "Custom TLV protocol design with Python tests"]],
    ]),
    assignments: ["Diagnose 5 intentionally misconfigured bus captures", "Write an I2C bus recovery routine", "Exchange sensor frames over CAN between two boards"],
    finalProject: "Multi-Bus Industrial Bridge (RS-485 Modbus ↔ CAN ↔ UART Diagnostics)",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Are real waveforms analyzed in class?", answer: "Yes, every protocol module pairs firmware implementation with hands-on logic analyzer and oscilloscope captures." },
    ],
    featured: true,
  },
  {
    slug: "iot-development",
    number: "10",
    title: "IoT Development",
    category: "Protocols & IoT",
    level: "Intermediate",
    duration: "8 Weeks",
    durationWeeks: 8,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/esp32-iot.jpg",
    shortDescription:
      "Architect secure end-to-end connected devices combining ESP32/STM32 sensors, BLE, Wi-Fi, MQTT over TLS, and AWS IoT Core.",
    fullDescription:
      "Go from raw sensor pins to fleet-ready cloud telemetry. Engineer robust wireless connectivity, X.509 mutual TLS authentication, shadow synchronization, low-power duty cycling, and structured JSON/CBOR payloads ready for production deployments.",
    technologies: ["ESP32", "MQTT", "AWS IoT", "Bluetooth"],
    outcomes: [
      "Provision and authenticate edge devices using X.509 certificates",
      "Design resilient MQTT topic hierarchies with QoS and Last Will",
      "Build offline-tolerant buffering and exponential backoff retries",
      "Orchestrate staged over-the-air firmware rollouts safely",
    ],
    prerequisites: ["C/Embedded C basics", "Familiarity with Wi-Fi/TCP-IP concepts"],
    hardware: ["ESP32-S3 kit", "BME280 & relay/actuator module"],
    software: ["ESP-IDF", "Mosquitto broker", "AWS IoT Core free-tier sandbox", "Python"],
    curriculum: makeCurriculum([
      ["Module 1: IoT System Architecture & Edge Sensors", "1.5 Weeks", ["Sensor acquisition, filtering & JSON/CBOR", "Edge-vs-cloud compute partitioning", "Provisioning workflows"]],
      ["Module 2: Networking — Wi-Fi, BLE & TCP/IP", "2 Weeks", ["Socket lifecycle & DNS/NTP sync", "BLE commissioning mobile flow", "Network outage recovery strategies"]],
      ["Module 3: MQTT, TLS Security & Cloud Brokers", "2.5 Weeks", ["MQTT QoS 0/1/2, retained messages & LWT", "TLS handshakes & mTLS certificates", "AWS IoT Core policies & device shadows"]],
      ["Module 4: Power, Reliability & Fleet Operations", "2 Weeks", ["Deep-sleep duty-cycle math", "Watchdog, crash dumps & remote logging", "Signed OTA firmware deployment"]],
    ]),
    assignments: ["Set up mutual TLS between ESP32 and MQTT broker", "Implement a Last Will offline alerting rule", "Calculate 12-month battery life budget"],
    finalProject: "End-to-End TLS-Secured Cold-Chain Monitoring Node & Cloud Telemetry Pipeline",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Does the project require paid cloud infrastructure?", answer: "No, all labs run on local Mosquitto brokers and AWS free-tier sandboxes." },
    ],
  },
  {
    slug: "freertos",
    number: "11",
    title: "FreeRTOS",
    category: "RTOS & Linux",
    level: "Intermediate",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/rtos-workstation.jpg",
    shortDescription:
      "Design deterministic multitasking firmware with preemptive scheduling, queues, mutexes, semaphores, event groups, and trace profiling.",
    fullDescription:
      "Single superloops break down quickly as products add displays, wireless stacks, control loops, and logging. Learn how RTOS kernels actually work under the hood—context switching, PendSV, SysTick—and master safe inter-task design patterns verified via timing traces.",
    technologies: ["FreeRTOS", "STM32", "ARM Cortex-M", "Debugging"],
    outcomes: [
      "Partition complex firmware cleanly into prioritized RTOS tasks",
      "Use queues, stream buffers, event groups, and direct notifications",
      "Prevent deadlocks, stack overflows, and priority inversion",
      "Profile CPU load and task switch jitter using trace visualizers",
    ],
    prerequisites: ["Embedded C & Cortex-M interrupt fundamentals"],
    hardware: ["STM32 Nucleo-F446RE or F407", "2-channel logic analyzer"],
    software: ["STM32CubeIDE", "FreeRTOS kernel", "SystemView / Tracealyzer concepts"],
    curriculum: makeCurriculum([
      ["Module 1: RTOS Internals & Task Scheduling", "1.5 Weeks", ["Superloop vs preemptive RTOS", "TCB, task states & PendSV context switch", "Static vs dynamic heap allocation schemes"]],
      ["Module 2: Synchronization & IPC Primitives", "1.5 Weeks", ["Queues, mailboxes & stream buffers", "Binary vs counting semaphores", "ISR-safe FromISR API rules"]],
      ["Module 3: Concurrency Hazards & Determinism", "1.5 Weeks", ["Mutexes & priority inheritance", "Deadlock & race condition avoidance", "Direct-to-task notifications for low latency"]],
      ["Module 4: Profiling, Power & Architecture", "1.5 Weeks", ["Stack watermark & overflow hooks", "Tickless idle low-power mode", "Deterministic multi-task system blueprint"]],
    ]),
    assignments: ["Build a 3-task producer-consumer pipeline", "Reproduce and fix priority inversion", "Measure context-switch overhead on a logic analyzer"],
    finalProject: "Real-Time Multi-Sensor Telemetry & Motor Control Application on FreeRTOS",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Will we understand context switching internals?", answer: "Yes, we step through PendSV and PSP stack restoration directly in the debugger." },
    ],
    featured: true,
  },
  {
    slug: "embedded-linux",
    number: "12",
    title: "Embedded Linux",
    category: "RTOS & Linux",
    level: "Advanced",
    duration: "10 Weeks",
    durationWeeks: 10,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/embedded-linux.jpg",
    shortDescription:
      "Master cross-compilation, U-Boot bootloaders, Linux kernel configuration, device trees, Buildroot/Yocto, and character drivers.",
    fullDescription:
      "Transition from bare-metal MCUs to full application processors. Build custom reproducible Linux distributions from scratch, tailor Device Tree overlays for custom peripherals, write loadable kernel modules, and engineer resilient userspace systemd services.",
    technologies: ["Embedded Linux", "Raspberry Pi", "C++", "GitHub"],
    outcomes: [
      "Trace the full boot chain from ROM code through U-Boot to init",
      "Cross-compile custom kernels and generate minimal root filesystems",
      "Modify Device Tree sources (.dts) to bind I2C/SPI/GPIO hardware",
      "Develop loadable Linux character device drivers and ioctl APIs",
    ],
    prerequisites: ["Strong C programming", "Basic Linux command-line familiarity"],
    hardware: ["Raspberry Pi 4 / BeagleBone Black", "USB-to-TTL serial cable", "microSD & I2C sensor"],
    software: ["Ubuntu host / WSL2", "Buildroot & Yocto overview", "crosstool-ng", "QEMU"],
    curriculum: makeCurriculum([
      ["Module 1: Toolchains, Bootloaders & Kernel Build", "2.5 Weeks", ["Host vs target cross-compilation", "U-Boot commands, environment & TFTP boot", "Kernel menuconfig & zImage/uImage"]],
      ["Module 2: Device Trees & Root Filesystems", "2.5 Weeks", ["Device Tree syntax, nodes & overlays", "BusyBox minimal rootfs & initramfs", "Buildroot reproducible image builds"]],
      ["Module 3: Userspace Systems & Peripherals", "2.5 Weeks", ["libgpiod, spidev & i2c-dev interfaces", "POSIX threads, sockets & epoll", "Systemd services & watchdog integration"]],
      ["Module 4: Kernel Modules & Yocto Foundations", "2.5 Weeks", ["Loadable kernel modules & procfs/sysfs", "Character device driver & wait queues", "Yocto layers, recipes & SDK export"]],
    ]),
    assignments: ["Boot a custom kernel over serial console", "Bind an I2C sensor via Device Tree overlay", "Write a misc character driver with read/write"],
    finalProject: "Custom Buildroot Embedded Linux Edge Gateway with Kernel Driver & Systemd Daemon",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Can I complete labs without a physical board?", answer: "Core bootloader and kernel labs also include QEMU emulation configs, though a Raspberry Pi or BeagleBone is recommended for GPIO/I2C modules." },
    ],
    featured: true,
  },
  {
    slug: "pcb-design",
    number: "13",
    title: "PCB Design",
    category: "Hardware & PCB",
    level: "Intermediate",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Hybrid"],
    image: "/images/pcb-design.jpg",
    shortDescription:
      "Design manufacturable 2- and 4-layer microcontroller PCBs in KiCad from schematic capture through impedance routing and Gerber release.",
    fullDescription:
      "Turn breadboard concepts into reliable, EMI-friendly commercial hardware. Master library management, power-rail decoupling, 4-layer ground plane stackups, USB differential pairs, DRC verification, and vendor-ready fabrication & assembly packages.",
    technologies: ["KiCad", "Electronics", "STM32", "Testing"],
    outcomes: [
      "Create clean multi-sheet schematics with validated ERC rules",
      "Build IPC-compliant schematic symbols and PCB footprints",
      "Route 4-layer STM32/ESP32 boards with proper return paths and diff pairs",
      "Generate Gerber, drill, BOM, and pick-and-place packages for fab houses",
    ],
    prerequisites: ["Basic electronics fundamentals"],
    hardware: ["Access to finished reference PCB during lab reviews"],
    software: ["KiCad 8.x", "FreeRouting (optional)", "Gerber viewer"],
    curriculum: makeCurriculum([
      ["Module 1: Schematic Capture & Component Engineering", "1.5 Weeks", ["Hierarchical schematic standards", "Symbol/footprint creation from datasheets", "ERC checks, net classes & BOM costing"]],
      ["Module 2: Layout Strategy & 2-Layer Routing", "1.5 Weeks", ["Mechanical constraints & board outlines", "Placement by signal flow & thermal relief", "Ground pours, vias & silkscreen polish"]],
      ["Module 3: 4-Layer High-Speed & EMC Hygiene", "1.5 Weeks", ["SIG-GND-PWR-SIG stackup fundamentals", "USB differential pair length matching", "Decoupling loops & crystal guard rings"]],
      ["Module 4: Manufacturing & Bring-Up Checklist", "1.5 Weeks", ["DFM/DFT test points & fiducials", "Gerber/NC drill & pick-and-place export", "First-power smoke test & rework tips"]],
    ]),
    assignments: ["Design a regulated 3.3V USB-C power board", "Create custom QFN/LQFP footprints", "Run full DFM review on a peer schematic"],
    finalProject: "Production-Ready 4-Layer STM32 & Sensor Carrier PCB (Complete Fab Package)",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Why KiCad instead of proprietary suites?", answer: "KiCad is open-source, industry-capable for complex multi-layer boards, and guarantees zero licensing friction for students and startups." },
    ],
  },
  {
    slug: "automotive-embedded-systems",
    number: "14",
    title: "Automotive Embedded Systems",
    category: "Specialization",
    level: "Advanced",
    duration: "8 Weeks",
    durationWeeks: 8,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/protocols-boards.jpg",
    shortDescription:
      "Explore ECU firmware architecture, CAN/CAN-FD, LIN, UDS diagnostics, bootloaders, AUTOSAR concepts, and ISO 26262 safety basics.",
    fullDescription:
      "Tailored for India's rapidly growing EV and automotive R&D ecosystem. Gain practical exposure to vehicle bus networking, diagnostic services, fault-tolerant flash bootloaders, and safety-critical firmware discipline expected in Tier-1 and OEM interviews.",
    technologies: ["CAN", "STM32", "ARM Cortex-M", "Embedded C"],
    outcomes: [
      "Design and decode CAN / CAN-FD frames and DBC signal databases",
      "Implement core UDS (ISO 14229) diagnostic request/response handlers",
      "Understand AUTOSAR Classic layered software architecture",
      "Apply ISO 26262 ASIL safety concepts and defensive MISRA-C checks",
    ],
    prerequisites: ["Embedded C & STM32 / ARM fundamentals"],
    hardware: ["2x STM32 boards with CAN transceivers", "USB-CAN adapter (lab)"],
    software: ["STM32CubeIDE", "CAN analyzer / SavvyCAN", "Python python-can"],
    curriculum: makeCurriculum([
      ["Module 1: Automotive ECU & Power Architecture", "1.5 Weeks", ["ECU hardware blocks & ISO 7637 transients", "Startup, sleep/wakeup & ignition lines", "MISRA-C compliance basics"]],
      ["Module 2: In-Vehicle Networks (CAN / LIN / CAN-FD)", "2.5 Weeks", ["Bit timing, arbitration & bus-off recovery", "DBC file creation & signal packing", "LIN master/slave frame schedules"]],
      ["Module 3: UDS Diagnostics & Bootloaders", "2 Weeks", ["ISO-TP multi-frame transport", "Diagnostic sessions, DTCs & ReadDataByID", "Fail-safe dual-bank bootloader design"]],
      ["Module 4: AUTOSAR & Functional Safety Overview", "2 Weeks", ["MCAL, BSW, RTE & SWC layers", "ISO 26262 hazard & ASIL overview", "EV BMS firmware case study"]],
    ]),
    assignments: ["Pack and unpack multi-signal CAN messages from a DBC spec", "Implement UDS 0x10/0x22 service handlers", "Simulate bus-off fault recovery"],
    finalProject: "Two-Node EV BMS & Dashboard ECU Cluster over CAN with UDS Diagnostics",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Is this helpful for EV startups and Tier-1 OEM interviews?", answer: "Yes, the curriculum directly mirrors technical screens for embedded automotive roles in Bengaluru and Pune." },
    ],
  },
  {
    slug: "robotics-development",
    number: "15",
    title: "Robotics Development",
    category: "Specialization",
    level: "Intermediate",
    duration: "8 Weeks",
    durationWeeks: 8,
    mode: ["Offline", "Hybrid"],
    image: "/images/robotics-arm.jpg",
    shortDescription:
      "Build autonomous mobile robots integrating PID motor control, encoders, IMU sensor fusion, kinematics, and ROS 2 Humble.",
    fullDescription:
      "Combine low-level real-time actuator firmware with high-level robotic middleware. Start with H-bridge PWM and quadrature encoders on STM32, tune closed-loop PID velocity controllers, and connect seamlessly to ROS 2 nodes for odometry and navigation.",
    technologies: ["ROS 2", "STM32", "Python", "Embedded Linux"],
    outcomes: [
      "Implement closed-loop PID speed control with encoder feedback",
      "Fuse IMU and wheel odometry for reliable pose estimation",
      "Develop ROS 2 publishers, subscribers, services, and launch files",
      "Simulate and visualize robot URDF models in RViz2 and Gazebo",
    ],
    prerequisites: ["C/C++ or Python fundamentals", "Basic microcontroller concepts"],
    hardware: ["Differential-drive chassis kit", "STM32 controller + Raspberry Pi", "Encoders & IMU"],
    software: ["ROS 2 Humble", "Ubuntu 22.04", "Gazebo / RViz2", "STM32CubeIDE"],
    curriculum: makeCurriculum([
      ["Module 1: Actuators, Encoders & Motor Firmware", "2 Weeks", ["PWM H-bridge drivers & current sensing", "Quadrature encoder timer decoding", "Velocity filtering"]],
      ["Module 2: PID Control & Kinematics", "2 Weeks", ["PID tuning (anti-windup, derivative filter)", "Differential-drive forward/inverse kinematics", "IMU calibration & complementary filter"]],
      ["Module 3: ROS 2 Middleware Foundations", "2 Weeks", ["Nodes, topics, services, actions & QoS", "URDF modeling & TF2 transform trees", "Serial bridge between MCU and ROS 2"]],
      ["Module 4: Perception & Navigation Intro", "2 Weeks", ["2D LiDAR scan processing", "SLAM mapping concepts", "Nav2 waypoint demonstration"]],
    ]),
    assignments: ["Tune a step-response PID motor loop", "Publish IMU data as a ROS 2 topic", "Visualize custom robot URDF in RViz2"],
    finalProject: "ROS 2 Autonomous Indoor Mapping & Obstacle-Avoidance Mobile Robot",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Is ROS 2 or ROS 1 used?", answer: "We exclusively teach ROS 2 Humble so skills align with current industry robotics stacks." },
    ],
  },
  {
    slug: "embedded-software-testing",
    number: "16",
    title: "Embedded Software Testing",
    category: "Specialization",
    level: "Intermediate",
    duration: "5 Weeks",
    durationWeeks: 5,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/path-labs.jpg",
    shortDescription:
      "Validate firmware quality with unit tests (Unity/Ceedling), hardware mocking, static analysis, HIL rigs, and CI pipelines.",
    fullDescription:
      "Writing firmware that compiles is easy; shipping firmware that never bricks in the field requires rigorous verification. Learn how modern embedded teams decouple hardware dependencies, run automated host tests on every push, and catch edge-case faults early.",
    technologies: ["Testing", "Embedded C", "GitHub", "Python"],
    outcomes: [
      "Write fast, deterministic unit tests using Unity and Ceedling",
      "Mock SPI/I2C/GPIO register layers cleanly for host execution",
      "Configure static analysis (Cppcheck/clang-tidy) and coverage reports",
      "Automate target-in-the-loop regression scripts in Python",
    ],
    prerequisites: ["C programming & basic Git usage"],
    hardware: ["Any STM32 or ESP32 target board for HIL demo"],
    software: ["Unity / Ceedling / CMock", "Cppcheck", "GitHub Actions", "Python pytest"],
    curriculum: makeCurriculum([
      ["Module 1: Testability & Firmware V-Model", "1 Week", ["Unit vs integration vs HIL test pyramid", "Isolating hardware dependencies", "Requirement traceability"]],
      ["Module 2: Unit Testing & Register Mocking", "1.5 Weeks", ["Unity assertions & fixtures", "CMock expectations for peripheral APIs", "Boundary value & equivalence testing"]],
      ["Module 3: Static Analysis & Coverage", "1.5 Weeks", ["Cppcheck & compiler warnings as errors", "Branch/line coverage with gcov/lcov", "Fuzzing protocol parsers"]],
      ["Module 4: CI Automation & HIL Scripting", "1 Week", ["GitHub Actions embedded build & test jobs", "Python pyserial automated rig tests", "Defect triage & regression reports"]],
    ]),
    assignments: ["Achieve 90%+ branch coverage on a ring buffer", "Mock an I2C temperature sensor error path", "Create a GitHub Actions firmware CI workflow"],
    finalProject: "Automated Unit, Static Analysis & HIL Test Suite for a Sensor Controller",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Can QA engineers without deep hardware skills take this?", answer: "Yes, C fundamentals are enough to start; we introduce hardware interface concepts step by step." },
    ],
  },
  {
    slug: "industrial-automation",
    number: "17",
    title: "Industrial Automation",
    category: "Specialization",
    level: "Intermediate",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Hybrid"],
    image: "/images/path-corporate.jpg",
    shortDescription:
      "Engineer rugged industrial monitoring and control systems with 4–20 mA loops, RS-485 Modbus, relays, optical isolation, and edge gateways.",
    fullDescription:
      "Factory environments demand noise immunity, electrical isolation, and uptime. Bridge embedded electronics with industrial automation concepts: current-loop sensing, isolated digital I/O, Modbus RTU/TCP gateways, PLC interoperability, and SCADA telemetry.",
    technologies: ["Modbus", "RS-485", "STM32", "IoT"],
    outcomes: [
      "Interface 4–20 mA analog loops and 24V industrial sensors safely",
      "Design opto-isolated relay/SSR actuator control boards",
      "Implement Modbus RTU master/slave nodes over RS-485",
      "Bridge shop-floor serial devices to MQTT dashboards",
    ],
    prerequisites: ["Basic electronics & microcontroller programming"],
    hardware: ["STM32/ESP32 industrial dev kit", "RS-485 transceiver", "4–20 mA simulator & relay module"],
    software: ["STM32CubeIDE", "Modbus Poll / Python pymodbus", "Node-RED"],
    curriculum: makeCurriculum([
      ["Module 1: Industrial Electrical Standards", "1.5 Weeks", ["24V field power & surge protection", "Optical isolation & DIN-rail architecture", "4–20 mA current loop conditioning"]],
      ["Module 2: Fieldbus & Modbus Protocols", "1.5 Weeks", ["RS-485 differential wiring & bias resistors", "Modbus RTU framing & register mapping", "Error handling & polling budgets"]],
      ["Module 3: Actuation & Control Logic", "1.5 Weeks", ["Fail-safe relay/SSR switching", "Interlock safety state machines", "PID temperature/level control basics"]],
      ["Module 4: IIoT Gateway Integration", "1.5 Weeks", ["Modbus RTU to MQTT bridging", "Local buffering for factory outages", "Health monitoring & alarms"]],
    ]),
    assignments: ["Condition and calibrate a 4–20 mA sensor input", "Read energy meter registers via Modbus RTU", "Build an automated interlock state machine"],
    finalProject: "Rugged RS-485 Modbus Multi-Sensor IIoT Gateway & Alert Panel",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Does this cover both firmware and field electrical interfaces?", answer: "Yes, we emphasize electrical robustness alongside clean protocol firmware." },
    ],
  },
  {
    slug: "edge-ai-and-tinyml",
    number: "18",
    title: "Edge AI and TinyML",
    category: "Specialization",
    level: "Advanced",
    duration: "6 Weeks",
    durationWeeks: 6,
    mode: ["Offline", "Live Online", "Hybrid"],
    image: "/images/sensors-chips.jpg",
    shortDescription:
      "Deploy quantized neural networks on ARM Cortex-M and ESP32-S3 microcontrollers for vibration anomaly, gesture, and audio detection.",
    fullDescription:
      "Bring intelligence directly to milliwatt-scale edge silicon without cloud round-trips. Collect real sensor datasets, perform DSP feature extraction (FFT/MFCC), quantize models to INT8, and benchmark latency and SRAM arena sizing on live hardware.",
    technologies: ["ESP32", "ARM Cortex-M", "Python", "Edge AI"],
    outcomes: [
      "Capture and label clean time-series sensor datasets directly from MCUs",
      "Extract lightweight FFT and spectral features on-device",
      "Quantize TensorFlow Lite Micro models to INT8 safely",
      "Profile inference latency, Flash footprint, and RAM arena usage",
    ],
    prerequisites: ["C/C++ microcontroller basics", "Basic Python familiarity"],
    hardware: ["ESP32-S3 or Cortex-M4 with IMU/MEMS mic"],
    software: ["Python & TensorFlow Lite Micro", "Edge Impulse", "ESP-IDF / CubeIDE"],
    curriculum: makeCurriculum([
      ["Module 1: TinyML Foundations & Data Acquisition", "1.5 Weeks", ["Edge vs Cloud inference trade-offs", "Streaming IMU/audio data pipelines", "Dataset hygiene & augmentation"]],
      ["Module 2: Signal Processing & Feature Design", "1.5 Weeks", ["Windowing, RMS & FFT basics", "Spectrograms & MFCC features", "CMSIS-DSP acceleration"]],
      ["Module 3: Model Training & Quantization", "1.5 Weeks", ["Compact 1D-CNN & anomaly autoencoders", "Post-training INT8 quantization", "Validating accuracy drop"]],
      ["Module 4: On-Device Deployment & Optimization", "1.5 Weeks", ["TFLite Micro tensor arena tuning", "Latency/power profiling on silicon", "Triggering real-time MQTT/GPIO alerts"]],
    ]),
    assignments: ["Stream 3-axis vibration samples at 200 Hz", "Quantize a gesture classifier below 60 KB Flash", "Benchmark inference time with cycle counter"],
    finalProject: "On-Device Motor Vibration Anomaly Detector with Real-Time LED & MQTT Alerts",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Do I need a GPU to complete this course?", answer: "No, TinyML models train in minutes on standard CPUs or free notebook environments." },
    ],
  },
  {
    slug: "embedded-systems-master-programme",
    number: "19",
    title: "Embedded Systems Master Programme",
    category: "Career Tracks",
    level: "Advanced",
    duration: "24 Weeks",
    durationWeeks: 24,
    mode: ["Offline", "Hybrid"],
    image: "/images/hero-pcb.jpg",
    shortDescription:
      "Comprehensive zero-to-industry bootcamp spanning Electronics, Embedded C/C++, STM32, Protocols, FreeRTOS, IoT, Linux, and PCB bring-up.",
    fullDescription:
      "Our flagship end-to-end engineering transformation track designed for graduates and transitioning engineers targeting core firmware, IoT, and embedded software roles. Includes dedicated workbench hours, weekly code reviews, capstone hardware builds, and technical interview preparation.",
    technologies: ["Embedded C", "STM32", "FreeRTOS", "Embedded Linux"],
    outcomes: [
      "Design and bring up complete microcontroller products end to end",
      "Write bare-metal ARM drivers, RTOS applications, and Linux services",
      "Build a portfolio of 6+ GitHub-documented, hardware-verified projects",
      "Pass rigorous whiteboard, datasheet, and debugging technical interviews",
    ],
    prerequisites: ["Engineering diploma/degree or equivalent coding aptitude"],
    hardware: ["Complete Spheronix Embedded Master Kit (STM32, ESP32, RPi, logic analyzer, sensors)"],
    software: ["GCC ARM", "STM32CubeIDE", "ESP-IDF", "KiCad", "Buildroot", "Git"],
    curriculum: makeCurriculum([
      ["Phase 1: Electronics & Embedded C/C++ Core", "6 Weeks", ["Circuit analysis & benchtop tools", "Pointers, bitwise masks & memory maps", "Modular C & zero-overhead C++17"]],
      ["Phase 2: ARM Cortex-M, STM32 & Serial Protocols", "6 Weeks", ["Bare-metal timers, ADC, DMA & NVIC", "UART, SPI, I2C, CAN & logic analyzer labs", "HardFault triage & debugging"]],
      ["Phase 3: FreeRTOS & Secure Connected IoT", "6 Weeks", ["Preemptive tasks, IPC & trace profiling", "ESP32 Wi-Fi/BLE & MQTT over TLS", "Signed OTA bootloader architecture"]],
      ["Phase 4: Embedded Linux, PCB & Capstone", "6 Weeks", ["Buildroot, Device Trees & kernel modules", "4-layer KiCad schematic & layout review", "Industry capstone & mock interviews"]],
    ]),
    assignments: ["Weekly lab check-offs & oscilloscope sign-offs", "Mandatory Git PR code reviews", "6 progressive hardware portfolio projects"],
    finalProject: "Custom PCB + Bare-Metal STM32 Node + FreeRTOS Telemetry + Linux Edge Gateway",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Is placement assistance included?", answer: "We provide portfolio review, GitHub structuring, resume alignment, and mock embedded technical interviews. (No unrealistic guaranteed-job promises.)" },
    ],
    featured: true,
  },
  {
    slug: "embedded-systems-internship",
    number: "20",
    title: "Embedded Systems Internship",
    category: "Career Tracks",
    level: "Beginner",
    duration: "8 Weeks",
    durationWeeks: 8,
    mode: ["Offline", "Hybrid"],
    image: "/images/path-corporate.jpg",
    shortDescription:
      "Structured project-based engineering internship blending guided firmware training, lab hardware access, mentor reviews, and project certification.",
    fullDescription:
      "Designed for pre-final and final-year engineering students seeking genuine hands-on hardware exposure rather than certificate-only training. Work inside simulated R&D sprints covering requirements, schematic selection, firmware implementation, testing, and technical reporting.",
    technologies: ["Embedded C", "STM32", "ESP32", "IoT"],
    outcomes: [
      "Experience end-to-end embedded product development workflows",
      "Collaborate using Git branches, pull requests, and issue tracking",
      "Build, test, and demonstrate a working hardware prototype",
      "Earn a project-verified Spheronix internship completion certificate",
    ],
    prerequisites: ["Basic C programming & electronics interest"],
    hardware: ["Lab kits provided for on-site interns (STM32/ESP32/Arduino options)"],
    software: ["VS Code", "STM32CubeIDE / ESP-IDF", "GitHub", "KiCad basics"],
    curriculum: makeCurriculum([
      ["Sprint 1: Core Onboarding & Firmware Boot Camp", "2 Weeks", ["Lab safety, oscilloscopes & multimeters", "Embedded C refresher & Git workflow", "Board bring-up & GPIO/UART labs"]],
      ["Sprint 2: Sensor, Protocol & Connectivity Build", "2 Weeks", ["SPI/I2C sensor drivers", "ESP32 Wi-Fi/MQTT or CAN bus task", "Design review checkpoint"]],
      ["Sprint 3: Prototype Integration & Debugging", "2 Weeks", ["Power rail verification & fault logging", "Logic analyzer validation", "PCB or enclosure packaging basics"]],
      ["Sprint 4: Documentation & Demo Day", "2 Weeks", ["Technical report & test matrix", "GitHub repository polish", "Live hardware jury presentation"]],
    ]),
    assignments: ["Weekly sprint stand-up updates", "Hardware bring-up checklist sign-off", "Final engineering report & demo video"],
    finalProject: "Team-Assigned Embedded / IoT Prototype Demonstrated on Spheronix Lab Bench",
    trainer: DEFAULT_TRAINER,
    faqs: [
      { question: "Does this fulfill university internship credit requirements?", answer: "Yes, we provide formal offer/completion letters, project reports, and attendance records required by engineering colleges." },
    ],
  },
];

export const ALL_COURSE_TECHNOLOGIES = Array.from(
  new Set(COURSES.flatMap((c) => c.technologies))
).sort();

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getRelatedCourses(course: Course, limit = 3): Course[] {
  return COURSES.filter(
    (c) => c.slug !== course.slug && (c.category === course.category || c.technologies.some((t) => course.technologies.includes(t)))
  ).slice(0, limit);
}
