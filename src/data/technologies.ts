export interface TechItem {
  id: string;
  name: string;
  short: string;
  category: string;
  accent: string;
}

export interface TechCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
  icon: string;
}

export const CAROUSEL_TECHNOLOGIES: TechItem[] = [
  { id: "stm32", name: "STM32", short: "ST", category: "Microcontrollers", accent: "#005BFF" },
  { id: "arm-cortex-m", name: "ARM Cortex-M", short: "ARM", category: "Architecture", accent: "#0091BD" },
  { id: "arduino", name: "Arduino", short: "AR", category: "Prototyping", accent: "#00979D" },
  { id: "esp32", name: "ESP32", short: "ESP", category: "Wireless MCU", accent: "#E7352C" },
  { id: "raspberry-pi", name: "Raspberry Pi", short: "RPi", category: "Embedded Linux", accent: "#A22846" },
  { id: "embedded-c", name: "Embedded C", short: "C", category: "Language", accent: "#283593" },
  { id: "cpp", name: "C++", short: "C++", category: "Language", accent: "#00599C" },
  { id: "python", name: "Python", short: "PY", category: "Scripting", accent: "#3776AB" },
  { id: "freertos", name: "FreeRTOS", short: "RT", category: "RTOS", accent: "#147BFF" },
  { id: "embedded-linux", name: "Embedded Linux", short: "ELX", category: "Embedded OS", accent: "#0B1B30" },
  { id: "linux", name: "Linux", short: "LNX", category: "Operating System", accent: "#1D4ED8" },
  { id: "zephyr", name: "Zephyr", short: "ZEP", category: "RTOS", accent: "#7929D2" },
  { id: "bluetooth", name: "Bluetooth", short: "BLE", category: "Wireless", accent: "#0082FC" },
  { id: "wifi", name: "Wi-Fi", short: "WiFi", category: "Wireless", accent: "#005BFF" },
  { id: "mqtt", name: "MQTT", short: "MQ", category: "Protocol", accent: "#660066" },
  { id: "can", name: "CAN", short: "CAN", category: "Automotive", accent: "#0B4F6C" },
  { id: "iot", name: "IoT", short: "IoT", category: "Connectivity", accent: "#147BFF" },
  { id: "github", name: "GitHub", short: "GIT", category: "DevTools", accent: "#171515" },
  { id: "aws-iot", name: "AWS IoT", short: "AWS", category: "Cloud", accent: "#FF9900" },
  { id: "kicad", name: "KiCad", short: "Ki", category: "PCB Design", accent: "#314CB0" },
  { id: "ros2", name: "ROS 2", short: "ROS", category: "Robotics", accent: "#22314E" },
];

export const TECHNOLOGY_CATEGORIES: TechCategory[] = [
  {
    id: "microcontrollers",
    title: "Microcontrollers and Processors",
    description: "Hands-on register programming and board bring-up across 8-, 32- and 64-bit targets.",
    items: ["STM32 (F4 / F7 / G4 / H7)", "ARM Cortex-M0/M4/M7", "ESP32 & ESP32-S3", "Arduino Uno / Mega", "Raspberry Pi & Compute Module", "PIC / AVR Foundations"],
    icon: "cpu",
  },
  {
    id: "languages",
    title: "Programming Languages",
    description: "Deterministic systems programming, memory safety, and automated test scripting.",
    items: ["Embedded C (C99 / C11)", "Modern Embedded C++ (C++17)", "ARM Thumb-2 Assembly", "Python for Hardware Testing", "Shell / Bash Scripting", "MISRA-C Coding Guidelines"],
    icon: "code",
  },
  {
    id: "os",
    title: "Embedded Operating Systems",
    description: "Deterministic scheduling, kernel internals, IPC primitives, and Linux BSPs.",
    items: ["FreeRTOS", "Zephyr RTOS", "Custom Bare-Metal Scheduler", "Embedded Linux", "Yocto Project & Buildroot", "Device Tree & Kernel Modules"],
    icon: "layers",
  },
  {
    id: "protocols",
    title: "Communication Protocols",
    description: "Bit-level framing, clock phase timing, and reliable peripheral bus drivers.",
    items: ["UART / USART", "SPI & QSPI", "I2C / SMBus", "CAN / CAN-FD", "RS-485 & Modbus RTU", "USB Device & Ethernet"],
    icon: "network",
  },
  {
    id: "wireless",
    title: "Wireless Technologies",
    description: "Low-power RF stacks, commissioning workflows, and connected telemetry.",
    items: ["Bluetooth Low Energy (BLE)", "Wi-Fi Station & AP Modes", "LoRa / LoRaWAN", "Zigbee & Thread Basics", "MQTT over TLS", "CoAP & HTTP/HTTPS"],
    icon: "wifi",
  },
  {
    id: "devtools",
    title: "Embedded Development Tools",
    description: "Reproducible builds, cross-compilation, CI pipelines, and version control.",
    items: ["STM32CubeIDE", "ESP-IDF & PlatformIO", "GCC ARM Toolchain & CMake", "Git & GitHub Actions", "VS Code Embedded Workflows", "OpenOCD & GDB"],
    icon: "wrench",
  },
  {
    id: "pcb",
    title: "PCB Design",
    description: "From schematic capture and impedance routing to Gerber manufacturing sign-off.",
    items: ["KiCad Schematic Capture", "Multi-Layer PCB Layout", "Power Supply & Decoupling", "EMC / EMI Design Rules", "BOM & Footprint Libraries", "Assembly & Bring-Up"],
    icon: "circuit-board",
  },
  {
    id: "testing",
    title: "Testing and Debugging",
    description: "Signal integrity inspection, fault-handler triage, and automated verification.",
    items: ["Digital Oscilloscopes", "Logic Analyzers", "SWD / JTAG Hardware Probes", "Unity & Ceedling Unit Tests", "HIL Testing Basics", "HardFault & Stack Analysis"],
    icon: "bug",
  },
  {
    id: "robotics",
    title: "Robotics",
    description: "Actuator control loops, sensor fusion, kinematics, and middleware nodes.",
    items: ["ROS 2 Humble", "Motor Drivers & PWM", "PID Closed-Loop Control", "IMU & LiDAR Integration", "Encoder Odometry", "Autonomous Navigation"],
    icon: "bot",
  },
  {
    id: "cloud",
    title: "Cloud Integration",
    description: "Device provisioning, fleet telemetry, OTA firmware updates, and dashboards.",
    items: ["AWS IoT Core", "MQTT Broker Architecture", "TLS Certificate Provisioning", "Secure OTA Bootloaders", "JSON / CBOR Payloads", "Time-Series Telemetry"],
    icon: "cloud",
  },
  {
    id: "automotive",
    title: "Automotive Systems",
    description: "In-vehicle networking, diagnostics, and safety-conscious firmware design.",
    items: ["CAN / CAN-FD & LIN Bus", "UDS Diagnostics Basics", "AUTOSAR Overview", "ISO 26262 Concepts", "Bootloaders & Flash Layout", "BMS & EV Control Basics"],
    icon: "car",
  },
  {
    id: "edge-ai",
    title: "Edge AI",
    description: "Deploying quantized machine learning inference directly on microcontrollers.",
    items: ["TensorFlow Lite Micro", "TinyML Audio & Vibration", "Edge Impulse Workflows", "Sensor Data Collection", "INT8 Quantization", "ESP32-S3 / Cortex-M Inference"],
    icon: "sparkles",
  },
];

