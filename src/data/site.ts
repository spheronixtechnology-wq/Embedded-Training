export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export const SITE_CONFIG = {
  name: "Spheronix Embedded Academy",
  companyName: "Spheronix Technology Pvt. Ltd.",
  tagline: "Silicon to Cloud Embedded Engineering Training",
  website: "https://spheronixtechnology.in",
  email: "support@spheronixtechnology.in",
  // Update with the official academy hotline before production launch
  phone: "+91 (080) 4120-0000",
  phoneNote: "Replace with verified academy phone number",
  address: {
    line1: "5th Floor, No. 8 & 9, Shantipura Main Road",
    line2: "Phase II, Electronic City, Konappana Agrahara",
    city: "Bengaluru, Karnataka – 560100, India",
  },
  hours: [
    { day: "Monday – Friday", time: "9:30 AM – 6:30 PM IST" },
    { day: "Saturday", time: "10:00 AM – 4:00 PM IST" },
    { day: "Sunday", time: "Closed (Lab Access by Schedule)" },
  ],
  socials: [
    { name: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
    { name: "YouTube", href: "https://www.youtube.com", icon: "youtube" },
    { name: "GitHub", href: "https://github.com", icon: "github" },
    { name: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  ],
};

// Configurable company-approved academy statistics (illustrative defaults; update with verified figures)
export const ACADEMY_STATS = [
  {
    id: "students",
    value: 3200,
    suffix: "+",
    label: "Students Trained",
    description: "Engineers & graduates mentored across batches",
    icon: "users",
  },
  {
    id: "projects",
    value: 180,
    suffix: "+",
    label: "Practical Projects",
    description: "Hardware-verified firmware & IoT builds",
    icon: "cpu",
  },
  {
    id: "technologies",
    value: 28,
    suffix: "+",
    label: "Technologies Covered",
    description: "MCUs, RTOS, protocols, cloud & PCB tools",
    icon: "layers",
  },
  {
    id: "hours",
    value: 12000,
    suffix: "+",
    label: "Training Hours",
    description: "Structured lab, lecture & debugging sessions",
    icon: "clock",
  },
];

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Learning",
    href: "/learning",
    dropdown: [
      {
        label: "All Courses",
        href: "/courses",
        description: "Browse 20 structured hardware and firmware courses.",
        icon: "book-open",
      },
      {
        label: "Learning Paths",
        href: "/learning-paths",
        description: "Follow step-by-step roadmaps from basics to RTOS.",
        icon: "route",
      },
      {
        label: "Career Paths",
        href: "/career-paths",
        description: "Role-based tracks aligned with industry engineering jobs.",
        icon: "briefcase",
      },
      {
        label: "Course Finder",
        href: "/course-finder",
        description: "Answer 6 quick questions to get tailored recommendations.",
        icon: "compass",
      },
      {
        label: "Skill Assessment",
        href: "/skill-map",
        description: "Explore the interactive embedded capability matrix.",
        icon: "grid",
      },
      {
        label: "Technologies",
        href: "/#technologies",
        description: "Inspect the MCUs, languages, and protocols we teach.",
        icon: "cpu",
      },
    ],
  },
  {
    label: "Practical Labs",
    href: "/practical-labs",
    dropdown: [
      {
        label: "Embedded C Lab",
        href: "/practical-labs?track=embedded-c",
        description: "Bitwise registers, pointers, memory maps & drivers.",
        icon: "code",
      },
      {
        label: "Arduino Lab",
        href: "/practical-labs?track=arduino",
        description: "Rapid prototyping with sensors, actuators & PWM.",
        icon: "zap",
      },
      {
        label: "STM32 Lab",
        href: "/practical-labs?track=stm32",
        description: "Bare-metal ARM Cortex-M timers, DMA & NVIC.",
        icon: "cpu",
      },
      {
        label: "IoT Lab",
        href: "/practical-labs?track=iot",
        description: "ESP32 Wi-Fi, BLE, MQTT telemetry & edge security.",
        icon: "wifi",
      },
      {
        label: "Firmware Debugging",
        href: "/practical-labs?track=debugging",
        description: "SWD/JTAG breakpoints, fault handlers & logic traces.",
        icon: "bug",
      },
      {
        label: "Practice Challenges",
        href: "/practical-labs#challenges",
        description: "Real-world engineering puzzles with annotated solutions.",
        icon: "terminal",
      },
    ],
  },
  {
    label: "Corporate Training",
    href: "/corporate-training",
    dropdown: [
      {
        label: "Corporate Training",
        href: "/corporate-training",
        description: "Tailored embedded & firmware upskilling for R&D teams.",
        icon: "building",
      },
      {
        label: "College Training",
        href: "/college-training",
        description: "Campus labs, semester tracks & placement readiness.",
        icon: "graduation-cap",
      },
      {
        label: "Faculty Development",
        href: "/college-training#fdp",
        description: "Hands-on workshops equipping educators on modern MCUs.",
        icon: "presentation",
      },
      {
        label: "Technical Workshops",
        href: "/corporate-training#workshops",
        description: "Intensive 2- to 5-day hardware bootcamps & hackathons.",
        icon: "wrench",
      },
    ],
  },
  {
    label: "Student Feedback",
    href: "/feedback",
  },
  {
    label: "Contact",
    href: "/contact",
  },
  {
    label: "Engineering Insights",
    href: "/insights",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Learning",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Learning Paths", href: "/learning-paths" },
      { label: "Career Paths", href: "/career-paths" },
      { label: "Practical Labs", href: "/practical-labs" },
      { label: "Skill Assessment", href: "/skill-map" },
    ],
  },
  {
    title: "Training",
    links: [
      { label: "Corporate Training", href: "/corporate-training" },
      { label: "College Training", href: "/college-training" },
      { label: "Workshops", href: "/corporate-training#workshops" },
      { label: "Internships", href: "/internships" },
      { label: "Faculty Development", href: "/college-training#fdp" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Engineering Insights", href: "/insights" },
      { label: "Free Tutorials", href: "/insights?category=Tutorials" },
      { label: "Projects", href: "/projects" },
      { label: "Student Feedback", href: "/feedback" },
      { label: "Certificate Verification", href: "/verify-certificate" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
];

export const GENERAL_FAQS = [
  {
    question: "Do I need prior hardware experience before enrolling?",
    answer:
      "No prior hardware experience is required for foundation courses such as Basic Electronics, C Programming, and Arduino Development. Each course page clearly lists prerequisites, and our Course Finder can match your current background to the right starting point.",
  },
  {
    question: "What hardware kits are used during training?",
    answer:
      "Depending on the track, learners work with STM32 Nucleo/Discovery boards, ESP32-DevKit modules, Arduino Uno/Mega kits, logic analyzers, oscilloscopes, and Raspberry Pi-based Embedded Linux targets. Classroom labs in Bengaluru provide full workbench equipment.",
  },
  {
    question: "Are programs available online, offline, and in hybrid mode?",
    answer:
      "Yes. Most core programs are offered as instructor-led classroom cohorts at Electronic City, Bengaluru, live online cohorts with guided hardware kits, and customised corporate or campus hybrid workshops.",
  },
  {
    question: "Will I receive a certificate after completion?",
    answer:
      "Learners who complete coursework, practical lab assignments, and the final hardware project receive a verifiable Spheronix Embedded Academy completion certificate with a unique credential ID.",
  },
  {
    question: "Can companies customise the syllabus for an engineering team?",
    answer:
      "Absolutely. We design custom training curricula mapped to your target MCU family, RTOS, communication stack, coding standards (such as MISRA-C), and product timelines.",
  },
  {
    question: "How do practical lab assessments work?",
    answer:
      "Every module includes register-level exercises, debugging challenges, logic analyzer waveform analysis, and code reviews so you graduate with verifiable hands-on firmware engineering skill rather than passive theory.",
  },
];

