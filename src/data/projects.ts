export interface FinalYearProject {
  slug: string;
  title: string;
  category: "IoT" | "STM32" | "Robotics" | "Automotive" | "Embedded Linux" | "Edge AI";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  image: string;
  summary: string;
  technologies: string[];
  hardware: string[];
  deliverables: string[];
}

export const PROJECTS: FinalYearProject[] = [
  {
    slug: "smart-ev-bms-can-monitor",
    title: "EV Battery Management Monitor with CAN-FD Diagnostics",
    category: "Automotive",
    difficulty: "Advanced",
    duration: "10 Weeks",
    image: "/images/stm32-board.jpg",
    summary:
      "Multi-cell lithium pack monitor measuring voltage, current, and temperature with real-time state-of-charge estimation broadcast over CAN.",
    technologies: ["STM32", "CAN", "Embedded C", "FreeRTOS"],
    hardware: ["STM32F446RE Nucleo", "CAN Transceiver MCP2551", "INA219 Current Sensor", "NTC Array"],
    deliverables: ["Schematic & KiCad layout", "FreeRTOS telemetry firmware", "CAN DBC signal spec", "Validation test report"],
  },
  {
    slug: "industrial-predictive-vibration-node",
    title: "Industrial Motor Predictive Maintenance TinyML Node",
    category: "Edge AI",
    difficulty: "Advanced",
    duration: "8 Weeks",
    image: "/images/rtos-workstation.jpg",
    summary:
      "Low-power vibration anomaly detector sampling an MEMS accelerometer, running quantized FFT/CNN inference on-device, and publishing alerts over MQTT.",
    technologies: ["ESP32", "TinyML", "MQTT", "Python"],
    hardware: ["ESP32-S3 DevKit", "ADXL345 IMU", "LiFePO4 Power Module"],
    deliverables: ["Dataset capture pipeline", "INT8 quantized model", "Edge firmware", "MQTT broker dashboard schema"],
  },
  {
    slug: "autonomous-warehouse-amr",
    title: "Autonomous Mobile Robot Prototype with ROS 2 Navigation",
    category: "Robotics",
    difficulty: "Advanced",
    duration: "12 Weeks",
    image: "/images/robotics-arm.jpg",
    summary:
      "Differential-drive robot combining STM32 closed-loop PID motor control with a Raspberry Pi ROS 2 stack for mapping and obstacle avoidance.",
    technologies: ["ROS 2", "STM32", "Embedded Linux", "UART"],
    hardware: ["Raspberry Pi 4", "STM32 Controller", "Quadrature Encoders", "2D LiDAR"],
    deliverables: ["PID controller firmware", "URDF & Gazebo simulation", "ROS 2 navigation launch pack", "Lab demo report"],
  },
  {
    slug: "secure-smart-agri-telemetry",
    title: "Solar-Powered Soil & Microclimate IoT Mesh Gateway",
    category: "IoT",
    difficulty: "Intermediate",
    duration: "6 Weeks",
    image: "/images/arduino-board.jpg",
    summary:
      "Ultra-low-power field sensing nodes sleeping below 40 uA between readings, transmitting structured packets securely over Wi-Fi/MQTT.",
    technologies: ["ESP32", "Wi-Fi", "MQTT", "AWS IoT"],
    hardware: ["ESP32-DevKit", "Capacitive Soil Sensor", "BME280", "Solar MPPT Charger"],
    deliverables: ["Deep-sleep power budget sheet", "TLS-secured firmware", "Enclosure reference", "Field log report"],
  },
  {
    slug: "dual-board-protocol-analyzer",
    title: "Multi-Protocol Serial Bridge & Diagnostic Test Jig",
    category: "STM32",
    difficulty: "Intermediate",
    duration: "6 Weeks",
    image: "/images/protocols-boards.jpg",
    summary:
      "Benchtop UART/SPI/I2C loopback tester built to verify timing jitter, clock stretching, and framing errors for embedded QA labs.",
    technologies: ["STM32", "SPI", "I2C", "UART"],
    hardware: ["2x STM32 Blue/Nucleo Boards", "Logic Analyzer", "Level Shifter Module"],
    deliverables: ["DMA loopback firmware", "Python CLI test runner", "Timing capture pack", "User manual"],
  },
  {
    slug: "linux-edge-camera-gateway",
    title: "Embedded Linux Telemetry & Diagnostics Edge Gateway",
    category: "Embedded Linux",
    difficulty: "Advanced",
    duration: "10 Weeks",
    image: "/images/path-labs.jpg",
    summary:
      "Custom Buildroot-based Linux image running deterministic systemd services to aggregate Modbus RTU sensors and expose secure health metrics.",
    technologies: ["Embedded Linux", "Python", "Modbus", "GitHub"],
    hardware: ["Raspberry Pi / SBC", "RS-485 HAT", "Industrial Temperature Sensor"],
    deliverables: ["Custom Buildroot config", "Device tree overlay", "Systemd service suite", "Bring-up guide"],
  },
];
