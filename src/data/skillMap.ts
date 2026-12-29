export type SkillLevel = "Foundation" | "Beginner" | "Intermediate" | "Advanced";

export interface SkillCell {
  topics: string[];
  courseSlug: string;
  courseTitle: string;
  status: "core" | "recommended" | "specialist";
}

export interface SkillRow {
  domain: string;
  shortDesc: string;
  cells: Record<SkillLevel, SkillCell>;
}

export const SKILL_LEVELS: SkillLevel[] = [
  "Foundation",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export const SKILL_MAP_ROWS: SkillRow[] = [
  {
    domain: "Programming",
    shortDesc: "Memory-safe C/C++, pointers, structs, and systems architecture.",
    cells: {
      Foundation: { topics: ["Variables", "Loops", "Functions"], courseSlug: "c-programming", courseTitle: "C Programming", status: "core" },
      Beginner: { topics: ["Pointers", "Bitwise Ops", "Structs"], courseSlug: "embedded-c-programming", courseTitle: "Embedded C Programming", status: "core" },
      Intermediate: { topics: ["Volatile", "Linker Scripts", "RAII"], courseSlug: "embedded-cpp", courseTitle: "Embedded C++", status: "recommended" },
      Advanced: { topics: ["Templates", "Static Polymorphism", "MISRA-C"], courseSlug: "embedded-cpp", courseTitle: "Embedded C++", status: "specialist" },
    },
  },
  {
    domain: "Electronics",
    shortDesc: "Circuit analysis, power rails, sensors, and board bring-up.",
    cells: {
      Foundation: { topics: ["Ohm's Law", "Passive Parts", "Multimeter"], courseSlug: "basic-electronics", courseTitle: "Basic Electronics", status: "core" },
      Beginner: { topics: ["Op-Amps", "Transistors", "Pull-Ups"], courseSlug: "basic-electronics", courseTitle: "Basic Electronics", status: "core" },
      Intermediate: { topics: ["LDO / Buck", "ESD Protection", "Signal Conditioning"], courseSlug: "pcb-design", courseTitle: "PCB Design", status: "recommended" },
      Advanced: { topics: ["High-Speed SI", "Power Integrity", "EMC Tuning"], courseSlug: "pcb-design", courseTitle: "PCB Design", status: "specialist" },
    },
  },
  {
    domain: "Microcontrollers",
    shortDesc: "ARM Cortex-M, ESP32, clocking trees, memory maps, and timers.",
    cells: {
      Foundation: { topics: ["GPIO", "Digital I/O", "ADC Basics"], courseSlug: "arduino-development", courseTitle: "Arduino Development", status: "core" },
      Beginner: { topics: ["Timers", "PWM", "External Interrupts"], courseSlug: "arm-architecture", courseTitle: "ARM Architecture", status: "core" },
      Intermediate: { topics: ["NVIC", "DMA Streams", "Low-Power Modes"], courseSlug: "stm32-microcontroller-programming", courseTitle: "STM32 Microcontroller Programming", status: "core" },
      Advanced: { topics: ["MPU", "Cache Coherency", "Dual-Core Boot"], courseSlug: "stm32-microcontroller-programming", courseTitle: "STM32 Microcontroller Programming", status: "specialist" },
    },
  },
  {
    domain: "Firmware",
    shortDesc: "Driver architecture, state machines, bootloaders, and flash layout.",
    cells: {
      Foundation: { topics: ["Superloop", "Debouncing", "HAL Setup"], courseSlug: "embedded-c-programming", courseTitle: "Embedded C Programming", status: "core" },
      Beginner: { topics: ["Ring Buffers", "State Machines", "ISRs"], courseSlug: "embedded-c-programming", courseTitle: "Embedded C Programming", status: "recommended" },
      Intermediate: { topics: ["Bare-Metal Drivers", "Startup Code", "Clock Init"], courseSlug: "stm32-microcontroller-programming", courseTitle: "STM32 Microcontroller Programming", status: "core" },
      Advanced: { topics: ["Custom Bootloader", "Signed OTA", "Fault Recovery"], courseSlug: "embedded-systems-master-programme", courseTitle: "Embedded Systems Master Programme", status: "specialist" },
    },
  },
  {
    domain: "Communication Protocols",
    shortDesc: "Wired serial framing, automotive buses, and packet integrity.",
    cells: {
      Foundation: { topics: ["UART TX/RX", "Baud Rates", "Logic Levels"], courseSlug: "communication-protocols", courseTitle: "Communication Protocols", status: "core" },
      Beginner: { topics: ["I2C Addressing", "SPI Modes", "Pull-Up Sizing"], courseSlug: "communication-protocols", courseTitle: "Communication Protocols", status: "core" },
      Intermediate: { topics: ["CAN Frames", "Modbus RTU", "CRC Checks"], courseSlug: "automotive-embedded-systems", courseTitle: "Automotive Embedded Systems", status: "recommended" },
      Advanced: { topics: ["CAN-FD", "UDS Diagnostics", "USB Enum"], courseSlug: "automotive-embedded-systems", courseTitle: "Automotive Embedded Systems", status: "specialist" },
    },
  },
  {
    domain: "RTOS",
    shortDesc: "Deterministic multitasking, synchronization, and timing budgets.",
    cells: {
      Foundation: { topics: ["Tick Timers", "Task States", "Stack Sizing"], courseSlug: "freertos", courseTitle: "FreeRTOS", status: "core" },
      Beginner: { topics: ["Queues", "Binary Semaphores", "Delays"], courseSlug: "freertos", courseTitle: "FreeRTOS", status: "core" },
      Intermediate: { topics: ["Mutex Inheritance", "Event Groups", "ISR-Safe APIs"], courseSlug: "freertos", courseTitle: "FreeRTOS", status: "recommended" },
      Advanced: { topics: ["Tickless Idle", "Trace Profiling", "Custom Scheduler"], courseSlug: "freertos", courseTitle: "FreeRTOS", status: "specialist" },
    },
  },
  {
    domain: "IoT",
    shortDesc: "Connected wireless devices, secure brokers, and fleet telemetry.",
    cells: {
      Foundation: { topics: ["Wi-Fi Scan", "HTTP GET", "Sensor JSON"], courseSlug: "esp32-development", courseTitle: "ESP32 Development", status: "core" },
      Beginner: { topics: ["MQTT Pub/Sub", "BLE GATT", "Deep Sleep"], courseSlug: "iot-development", courseTitle: "IoT Development", status: "core" },
      Intermediate: { topics: ["TLS Certs", "AWS IoT Core", "OTA Updates"], courseSlug: "iot-development", courseTitle: "IoT Development", status: "recommended" },
      Advanced: { topics: ["Edge Gateways", "Fleet Provisioning", "TinyML Nodes"], courseSlug: "edge-ai-and-tinyml", courseTitle: "Edge AI and TinyML", status: "specialist" },
    },
  },
  {
    domain: "PCB Design",
    shortDesc: "Schematic capture, 4-layer routing, BOM review, and bring-up.",
    cells: {
      Foundation: { topics: ["Symbols", "Nets", "Schematic ERC"], courseSlug: "pcb-design", courseTitle: "PCB Design", status: "core" },
      Beginner: { topics: ["Footprints", "2-Layer Routing", "Ground Pour"], courseSlug: "pcb-design", courseTitle: "PCB Design", status: "core" },
      Intermediate: { topics: ["4-Layer Stackup", "USB Diff Pairs", "DRC Rules"], courseSlug: "pcb-design", courseTitle: "PCB Design", status: "recommended" },
      Advanced: { topics: ["RF Trace Tuning", "DFM Package", "Thermal Vias"], courseSlug: "pcb-design", courseTitle: "PCB Design", status: "specialist" },
    },
  },
  {
    domain: "Embedded Linux",
    shortDesc: "U-Boot, kernel drivers, device trees, and root filesystems.",
    cells: {
      Foundation: { topics: ["Linux CLI", "SSH", "GPIO Sysfs"], courseSlug: "embedded-linux", courseTitle: "Embedded Linux", status: "core" },
      Beginner: { topics: ["Cross-Compile", "Systemd", "I2C Userspace"], courseSlug: "embedded-linux", courseTitle: "Embedded Linux", status: "core" },
      Intermediate: { topics: ["Device Trees", "Buildroot", "U-Boot Env"], courseSlug: "embedded-linux", courseTitle: "Embedded Linux", status: "recommended" },
      Advanced: { topics: ["Kernel Modules", "Yocto Recipes", "Secure Boot"], courseSlug: "embedded-linux", courseTitle: "Embedded Linux", status: "specialist" },
    },
  },
  {
    domain: "Robotics",
    shortDesc: "Motion control, sensor fusion, kinematics, and ROS 2 nodes.",
    cells: {
      Foundation: { topics: ["DC Motors", "H-Bridge", "Servo PWM"], courseSlug: "robotics-development", courseTitle: "Robotics Development", status: "core" },
      Beginner: { topics: ["Encoders", "IMU Reading", "PID Loops"], courseSlug: "robotics-development", courseTitle: "Robotics Development", status: "core" },
      Intermediate: { topics: ["ROS 2 Topics", "URDF Models", "LiDAR Scan"], courseSlug: "robotics-development", courseTitle: "Robotics Development", status: "recommended" },
      Advanced: { topics: ["SLAM Mapping", "Nav2 Stack", "Real-Time Control"], courseSlug: "robotics-development", courseTitle: "Robotics Development", status: "specialist" },
    },
  },
  {
    domain: "Testing",
    shortDesc: "Oscilloscope capture, unit tests, static analysis, and HIL.",
    cells: {
      Foundation: { topics: ["Continuity Test", "Breakpoints", "Watch Windows"], courseSlug: "embedded-software-testing", courseTitle: "Embedded Software Testing", status: "core" },
      Beginner: { topics: ["Logic Decoding", "Boundary Cases", "Unit Assertions"], courseSlug: "embedded-software-testing", courseTitle: "Embedded Software Testing", status: "core" },
      Intermediate: { topics: ["Unity/Ceedling", "Register Mocks", "Cppcheck"], courseSlug: "embedded-software-testing", courseTitle: "Embedded Software Testing", status: "recommended" },
      Advanced: { topics: ["HIL Rigs", "Fault Injection", "Coverage CI"], courseSlug: "embedded-software-testing", courseTitle: "Embedded Software Testing", status: "specialist" },
    },
  },
];

