export interface LearningPathStep {
  step: number;
  title: string;
  courseSlug: string;
  duration: string;
  focus: string;
}

export interface LearningPath {
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  summary: string;
  technologies: string[];
  accent: string;
  steps: LearningPathStep[];
}

export interface CareerPath {
  slug: string;
  title: string;
  summary: string;
  averageTimeline: string;
  demandTag: string;
  image: string;
  skills: string[];
  technologies: string[];
  courseSequence: { title: string; slug: string; duration: string }[];
  projects: string[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    slug: "beginner-embedded-systems",
    title: "Beginner Embedded Systems",
    level: "Beginner",
    duration: "13 Weeks",
    summary: "Start from zero hardware experience and build complete sensor-driven prototypes with confidence.",
    technologies: ["Electronics", "C", "Arduino", "UART"],
    accent: "#005BFF",
    steps: [
      { step: 1, title: "Basic Electronics", courseSlug: "basic-electronics", duration: "4 Weeks", focus: "Circuits, power rails & oscilloscopes" },
      { step: 2, title: "C Programming", courseSlug: "c-programming", duration: "5 Weeks", focus: "Pointers, structs & bitwise math" },
      { step: 3, title: "Arduino Development", courseSlug: "arduino-development", duration: "4 Weeks", focus: "GPIO, PWM, sensors & FSMs" },
    ],
  },
  {
    slug: "embedded-firmware-development",
    title: "Embedded Firmware Development",
    level: "Intermediate",
    duration: "25 Weeks",
    summary: "Master bare-metal Cortex-M drivers, bus protocols, and deterministic RTOS product firmware.",
    technologies: ["Embedded C", "ARM Cortex-M", "STM32", "FreeRTOS"],
    accent: "#0045D8",
    steps: [
      { step: 1, title: "Embedded C Programming", courseSlug: "embedded-c-programming", duration: "6 Weeks", focus: "Volatile, linker scripts & ISRs" },
      { step: 2, title: "ARM Architecture", courseSlug: "arm-architecture", duration: "5 Weeks", focus: "NVIC, Thumb-2 & fault handlers" },
      { step: 3, title: "STM32 Programming", courseSlug: "stm32-microcontroller-programming", duration: "8 Weeks", focus: "Timers, DMA, ADC & low power" },
      { step: 4, title: "FreeRTOS", courseSlug: "freertos", duration: "6 Weeks", focus: "Tasks, mutexes & timing traces" },
    ],
  },
  {
    slug: "iot-development",
    title: "IoT Development",
    level: "Intermediate",
    duration: "19 Weeks",
    summary: "Connect low-power sensor nodes securely over Wi-Fi, BLE, MQTT, and TLS-authenticated cloud brokers.",
    technologies: ["ESP32", "Wi-Fi", "Bluetooth", "MQTT", "AWS IoT"],
    accent: "#147BFF",
    steps: [
      { step: 1, title: "Embedded C Programming", courseSlug: "embedded-c-programming", duration: "6 Weeks", focus: "Deterministic drivers & ring buffers" },
      { step: 2, title: "ESP32 Development", courseSlug: "esp32-development", duration: "5 Weeks", focus: "ESP-IDF, dual-core & deep sleep" },
      { step: 3, title: "IoT Development", courseSlug: "iot-development", duration: "8 Weeks", focus: "mTLS, MQTT, OTA & AWS IoT" },
    ],
  },
  {
    slug: "stm32-development",
    title: "STM32 Development",
    level: "Intermediate",
    duration: "19 Weeks",
    summary: "Go deep into STM32F4/G4/H7 silicon from datasheet registers through multi-bus DMA drivers.",
    technologies: ["STM32", "SPI", "I2C", "DMA", "FreeRTOS"],
    accent: "#005BFF",
    steps: [
      { step: 1, title: "ARM Architecture", courseSlug: "arm-architecture", duration: "5 Weeks", focus: "Cortex-M core & NVIC" },
      { step: 2, title: "STM32 Programming", courseSlug: "stm32-microcontroller-programming", duration: "8 Weeks", focus: "Bare-metal peripheral stack" },
      { step: 3, title: "Communication Protocols", courseSlug: "communication-protocols", duration: "6 Weeks", focus: "UART, SPI, I2C & CAN waveforms" },
    ],
  },
  {
    slug: "embedded-linux",
    title: "Embedded Linux",
    level: "Advanced",
    duration: "21 Weeks",
    summary: "Build reproducible Linux BSPs, custom kernels, device trees, and loadable hardware drivers.",
    technologies: ["Embedded Linux", "C", "Buildroot", "Device Tree"],
    accent: "#0B1B30",
    steps: [
      { step: 1, title: "C Programming", courseSlug: "c-programming", duration: "5 Weeks", focus: "Systems memory & pointers" },
      { step: 2, title: "Communication Protocols", courseSlug: "communication-protocols", duration: "6 Weeks", focus: "Hardware buses & debugging" },
      { step: 3, title: "Embedded Linux", courseSlug: "embedded-linux", duration: "10 Weeks", focus: "U-Boot, kernel, DT & drivers" },
    ],
  },
  {
    slug: "automotive-embedded-systems",
    title: "Automotive Embedded Systems",
    level: "Advanced",
    duration: "22 Weeks",
    summary: "Prepare for ECU, EV BMS, and Tier-1 automotive roles with CAN-FD, UDS, and safety-minded C.",
    technologies: ["CAN", "STM32", "UDS", "MISRA-C"],
    accent: "#0045D8",
    steps: [
      { step: 1, title: "Embedded C Programming", courseSlug: "embedded-c-programming", duration: "6 Weeks", focus: "MISRA-C & defensive design" },
      { step: 2, title: "STM32 Programming", courseSlug: "stm32-microcontroller-programming", duration: "8 Weeks", focus: "Timers, ADC & DMA" },
      { step: 3, title: "Automotive Embedded Systems", courseSlug: "automotive-embedded-systems", duration: "8 Weeks", focus: "CAN-FD, UDS & AUTOSAR" },
    ],
  },
  {
    slug: "robotics-development",
    title: "Robotics Development",
    level: "Intermediate",
    duration: "22 Weeks",
    summary: "Unite real-time motor firmware on STM32 with ROS 2 perception, kinematics, and navigation.",
    technologies: ["ROS 2", "STM32", "Python", "PID"],
    accent: "#147BFF",
    steps: [
      { step: 1, title: "Embedded C Programming", courseSlug: "embedded-c-programming", duration: "6 Weeks", focus: "Interrupts & low-level drivers" },
      { step: 2, title: "STM32 Programming", courseSlug: "stm32-microcontroller-programming", duration: "8 Weeks", focus: "PWM, encoders & IMU buses" },
      { step: 3, title: "Robotics Development", courseSlug: "robotics-development", duration: "8 Weeks", focus: "PID loops & ROS 2 Nav2" },
    ],
  },
  {
    slug: "pcb-design",
    title: "PCB Design",
    level: "Intermediate",
    duration: "10 Weeks",
    summary: "Move cleanly from circuit theory to manufacturable 4-layer KiCad boards and bring-up testing.",
    technologies: ["KiCad", "Electronics", "EMC", "DFM"],
    accent: "#071829",
    steps: [
      { step: 1, title: "Basic Electronics", courseSlug: "basic-electronics", duration: "4 Weeks", focus: "Power rails & passive physics" },
      { step: 2, title: "PCB Design", courseSlug: "pcb-design", duration: "6 Weeks", focus: "4-layer stackup, routing & Gerbers" },
    ],
  },
  {
    slug: "embedded-testing",
    title: "Embedded Testing",
    level: "Intermediate",
    duration: "17 Weeks",
    summary: "Master firmware verification, automated mocking, logic captures, and CI-driven regression rigs.",
    technologies: ["Testing", "Unity", "Python", "GitHub"],
    accent: "#005BFF",
    steps: [
      { step: 1, title: "Embedded C Programming", courseSlug: "embedded-c-programming", duration: "6 Weeks", focus: "Testable driver abstractions" },
      { step: 2, title: "Communication Protocols", courseSlug: "communication-protocols", duration: "6 Weeks", focus: "Bus timing verification" },
      { step: 3, title: "Embedded Software Testing", courseSlug: "embedded-software-testing", duration: "5 Weeks", focus: "Unit mocks, coverage & HIL" },
    ],
  },
];

export const CAREER_PATHS: CareerPath[] = [
  {
    slug: "embedded-software-engineer",
    title: "Embedded Software Engineer",
    summary: "Design modular software architectures bridging microcontrollers, Linux targets, and connected hardware products.",
    averageTimeline: "6 Months",
    demandTag: "Core Industry Role",
    image: "/images/path-training.jpg",
    skills: ["Embedded C & C++17", "RTOS Multitasking", "Peripheral Driver Design", "Git & Unit Testing"],
    technologies: ["STM32", "Embedded C", "C++", "FreeRTOS"],
    courseSequence: [
      { title: "Embedded C Programming", slug: "embedded-c-programming", duration: "6 Weeks" },
      { title: "Embedded C++", slug: "embedded-cpp", duration: "6 Weeks" },
      { title: "STM32 Microcontroller Programming", slug: "stm32-microcontroller-programming", duration: "8 Weeks" },
      { title: "FreeRTOS", slug: "freertos", duration: "6 Weeks" },
    ],
    projects: ["DMA Multi-Sensor Data Logger", "C++17 Zero-Heap Driver Suite", "Multi-Task FreeRTOS Telemetry Node"],
  },
  {
    slug: "firmware-developer",
    title: "Firmware Developer",
    summary: "Own silicon bring-up, register-level drivers, bootloaders, power optimization, and SWD/JTAG debugging.",
    averageTimeline: "5–6 Months",
    demandTag: "High Demand",
    image: "/images/stm32-board.jpg",
    skills: ["Datasheet & Reference Manual Fluency", "Linker Scripts & Startup Code", "Interrupt & DMA Pipelines", "HardFault Analysis"],
    technologies: ["ARM Cortex-M", "STM32", "Embedded C", "SPI/I2C"],
    courseSequence: [
      { title: "Embedded C Programming", slug: "embedded-c-programming", duration: "6 Weeks" },
      { title: "ARM Architecture", slug: "arm-architecture", duration: "5 Weeks" },
      { title: "STM32 Microcontroller Programming", slug: "stm32-microcontroller-programming", duration: "8 Weeks" },
      { title: "Communication Protocols", slug: "communication-protocols", duration: "6 Weeks" },
    ],
    projects: ["Bare-Metal Bootloader & App Jump", "SPI Flash Ring Logger", "Logic-Analyzer Verified Bus Bridge"],
  },
  {
    slug: "iot-engineer",
    title: "IoT Engineer",
    summary: "Architect battery-powered edge devices, wireless protocols, mutual TLS security, and scalable cloud telemetry.",
    averageTimeline: "4–5 Months",
    demandTag: "Rapid Growth",
    image: "/images/protocols-boards.jpg",
    skills: ["ESP32 / BLE / Wi-Fi", "MQTT & TLS Security", "Low-Power Sleep Budgets", "OTA Rollouts"],
    technologies: ["ESP32", "MQTT", "Bluetooth", "AWS IoT"],
    courseSequence: [
      { title: "Embedded C Programming", slug: "embedded-c-programming", duration: "6 Weeks" },
      { title: "ESP32 Development", slug: "esp32-development", duration: "5 Weeks" },
      { title: "IoT Development", slug: "iot-development", duration: "8 Weeks" },
      { title: "Edge AI and TinyML", slug: "edge-ai-and-tinyml", duration: "6 Weeks" },
    ],
    projects: ["TLS-Secured Cold-Chain Node", "BLE Provisioning Beacon", "TinyML Vibration Alert Edge Device"],
  },
  {
    slug: "embedded-testing-engineer",
    title: "Embedded Testing Engineer",
    summary: "Guarantee firmware reliability through unit test suites, register mocks, automated Python HIL rigs, and CI gates.",
    averageTimeline: "4 Months",
    demandTag: "Quality Critical",
    image: "/images/path-labs.jpg",
    skills: ["Unity / Ceedling / CMock", "Static Analysis & Coverage", "Protocol Waveform Decoding", "Automated HIL Scripts"],
    technologies: ["Testing", "Python", "GitHub", "Embedded C"],
    courseSequence: [
      { title: "C Programming", slug: "c-programming", duration: "5 Weeks" },
      { title: "Communication Protocols", slug: "communication-protocols", duration: "6 Weeks" },
      { title: "Embedded Software Testing", slug: "embedded-software-testing", duration: "5 Weeks" },
    ],
    projects: ["CI-Driven Ring Buffer Test Suite", "Serial Loopback Validation Jig", "Automated Regression Harness"],
  },
  {
    slug: "pcb-design-engineer",
    title: "PCB Design Engineer",
    summary: "Translate product specs into clean multi-sheet schematics, EMC-safe 4-layer layouts, and production fab packages.",
    averageTimeline: "3–4 Months",
    demandTag: "Hardware Core",
    image: "/images/hero-pcb.jpg",
    skills: ["Schematic Capture & BOM", "2/4-Layer Impedance Routing", "Power Integrity & Decoupling", "DFM / Gerber Sign-Off"],
    technologies: ["KiCad", "Electronics", "STM32", "EMC"],
    courseSequence: [
      { title: "Basic Electronics", courseTitle: undefined, slug: "basic-electronics", duration: "4 Weeks" } as { title: string; slug: string; duration: string },
      { title: "PCB Design", slug: "pcb-design", duration: "6 Weeks" },
      { title: "STM32 Microcontroller Programming", slug: "stm32-microcontroller-programming", duration: "8 Weeks" },
    ],
    projects: ["USB-C Regulated Power Rail Board", "4-Layer STM32 Carrier PCB", "First-Power Bring-Up Report"],
  },
  {
    slug: "robotics-engineer",
    title: "Robotics Engineer",
    summary: "Combine deterministic motor control loops with sensor fusion, kinematics, and ROS 2 autonomous navigation.",
    averageTimeline: "6 Months",
    demandTag: "Deep Tech",
    image: "/images/robotics-arm.jpg",
    skills: ["PID Control & Encoders", "IMU Sensor Fusion", "ROS 2 Nodes & TF2", "Simulation in Gazebo"],
    technologies: ["ROS 2", "STM32", "Python", "Embedded Linux"],
    courseSequence: [
      { title: "Embedded C Programming", slug: "embedded-c-programming", duration: "6 Weeks" },
      { title: "STM32 Microcontroller Programming", slug: "stm32-microcontroller-programming", duration: "8 Weeks" },
      { title: "Robotics Development", slug: "robotics-development", duration: "8 Weeks" },
    ],
    projects: ["Closed-Loop Motor Velocity Controller", "Differential-Drive ROS 2 Robot", "2D LiDAR Indoor Mapping Demo"],
  },
  {
    slug: "automotive-embedded-engineer",
    title: "Automotive Embedded Engineer",
    summary: "Build reliable EV, ADAS, and body-control ECUs mastering CAN-FD, UDS diagnostics, AUTOSAR, and MISRA-C.",
    averageTimeline: "6 Months",
    demandTag: "EV & Tier-1",
    image: "/images/protocols-boards.jpg",
    skills: ["CAN / CAN-FD & LIN", "UDS Diagnostics", "Fail-Safe Bootloaders", "ISO 26262 Basics"],
    technologies: ["CAN", "STM32", "ARM Cortex-M", "Embedded C"],
    courseSequence: [
      { title: "Embedded C Programming", slug: "embedded-c-programming", duration: "6 Weeks" },
      { title: "STM32 Microcontroller Programming", slug: "stm32-microcontroller-programming", duration: "8 Weeks" },
      { title: "Automotive Embedded Systems", slug: "automotive-embedded-systems", duration: "8 Weeks" },
    ],
    projects: ["Dual-Node CAN BMS Cluster", "UDS Diagnostic Service Stack", "Flash Bootloader Jump Utility"],
  },
  {
    slug: "embedded-linux-engineer",
    title: "Embedded Linux Engineer",
    summary: "Engineer custom Linux images, Device Trees, board support packages, and kernel drivers for smart edge systems.",
    averageTimeline: "6 Months",
    demandTag: "Senior Track",
    image: "/images/embedded-linux.jpg",
    skills: ["U-Boot & Boot Chain", "Kernel Configuration & Modules", "Device Tree Overlays", "Buildroot / Yocto"],
    technologies: ["Embedded Linux", "Raspberry Pi", "C++", "GitHub"],
    courseSequence: [
      { title: "C Programming", slug: "c-programming", duration: "5 Weeks" },
      { title: "Communication Protocols", slug: "communication-protocols", duration: "6 Weeks" },
      { title: "Embedded Linux", slug: "embedded-linux", duration: "10 Weeks" },
    ],
    projects: ["Custom Buildroot Edge Image", "Device Tree I2C Sensor Binding", "Character Driver with Wait Queue"],
  },
];

export function getCareerPathBySlug(slug: string): CareerPath | undefined {
  return CAREER_PATHS.find((c) => c.slug === slug);
}
