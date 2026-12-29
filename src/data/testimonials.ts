export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  rating: number;
  feedback: string;
  course: string;
  completionDate: string;
  initials: string;
  avatarBg: string;
  featured: boolean;
}

// Note: Representative demonstration testimonials for frontend UI preview.
// Replace with verified, approved graduate feedback prior to public production launch.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Arjun Nair",
    role: "Firmware Engineer",
    organization: "Bengaluru Automotive Supplier",
    rating: 5,
    feedback:
      "Writing bare-metal SPI, I2C, and DMA drivers directly from the STM32 reference manual changed how I read datasheets. The logic analyzer lab sessions directly prepared me for my technical interviews.",
    course: "STM32 Microcontroller Programming",
    completionDate: "November 2026",
    initials: "AN",
    avatarBg: "#005BFF",
    featured: true,
  },
  {
    id: "t2",
    name: "Priya Deshmukh",
    role: "Embedded Software Trainee",
    organization: "BMS College of Engineering",
    rating: 5,
    feedback:
      "I started with only basic C syntax and struggled with pointers. By week six, I had built a multi-tasking FreeRTOS sensor logger with queues and mutexes on real hardware.",
    course: "FreeRTOS",
    completionDate: "October 2026",
    initials: "PD",
    avatarBg: "#071829",
    featured: true,
  },
  {
    id: "t3",
    name: "Karthik Subramanian",
    role: "IoT Product Developer",
    organization: "Industrial Telemetry Startup",
    rating: 5,
    feedback:
      "The ESP32 and MQTT architecture modules covered real-world pitfalls like watchdog resets, brown-out detection, and TLS certificate handling—topics most online tutorials skip entirely.",
    course: "IoT Development",
    completionDate: "September 2026",
    initials: "KS",
    avatarBg: "#0045D8",
    featured: true,
  },
  {
    id: "t4",
    name: "Sneha Kulkarni",
    role: "Electronics Graduate",
    organization: "PES University",
    rating: 5,
    feedback:
      "Having an oscilloscope and debugger at the bench made communication protocols click immediately. Capturing live UART framing errors taught me more in one afternoon than a full semester of slides.",
    course: "Communication Protocols",
    completionDate: "August 2026",
    initials: "SK",
    avatarBg: "#147BFF",
    featured: true,
  },
  {
    id: "t5",
    name: "Rohan Verma",
    role: "Hardware Design Engineer",
    organization: "Electronic City R&D Team",
    rating: 5,
    feedback:
      "Our engineering team completed a custom 4-day PCB design and EMC layout workshop with Spheronix. Our board rev-A bring-up had zero power-rail shorts thanks to the review checklist we learned.",
    course: "PCB Design",
    completionDate: "July 2026",
    initials: "RV",
    avatarBg: "#0B1B30",
    featured: true,
  },
  {
    id: "t6",
    name: "Meera Menon",
    role: "Embedded QA Engineer",
    organization: "Connected Devices Company",
    rating: 4,
    feedback:
      "The Embedded Software Testing modules showed us how to mock hardware registers cleanly and run automated Unity tests in CI. Practical, concise, and immediately useful at work.",
    course: "Embedded Software Testing",
    completionDate: "June 2026",
    initials: "MM",
    avatarBg: "#0052CC",
    featured: false,
  },
];

