export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: {
    filename: string;
    language: string;
    content: string;
  };
  callout?: string;
}

export interface Article {
  slug: string;
  title: string;
  category: "Architecture" | "RTOS" | "Protocols" | "Tutorials" | "Debugging" | "IoT";
  readTime: string;
  publishedDate: string;
  author: string;
  authorRole: string;
  image: string;
  excerpt: string;
  featuredHomepage?: boolean;
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: "understanding-stm32-microcontroller-architecture",
    title: "Understanding STM32 Microcontroller Architecture",
    category: "Architecture",
    readTime: "8 min read",
    publishedDate: "December 12, 2026",
    author: "Spheronix Firmware Team",
    authorRole: "Embedded Systems Engineering",
    image: "/images/stm32-board.jpg",
    excerpt:
      "A practical walkthrough of the ARM Cortex-M4 core, AHB/APB bus matrices, clock tree configuration, memory map regions, and how peripherals execute with deterministic latency.",
    featuredHomepage: true,
    sections: [
      {
        id: "bus-matrix",
        heading: "1. Inside the Core & AHB/APB Bus Matrix",
        paragraphs: [
          "Every STM32 microcontroller pairs an ARM Cortex-M processor core with vendor-designed peripheral buses. High-speed blocks such as Flash, SRAM, DMA controllers, and GPIO ports connect through the AHB (Advanced High-Performance Bus), whereas lower-frequency peripherals like UART, I2C, and general-purpose timers hang off APB1 and APB2 bridges.",
          "Understanding this bus separation matters immediately when tuning performance: toggling a pin over AHB executes in a single clock cycle, while configuring clock gating inside RCC before touching any peripheral register prevents silent BusFault exceptions.",
        ],
        callout: "Always enable the peripheral clock in RCC before reading or writing any peripheral register—unclocked bus accesses fail silently or fault depending on the MCU family.",
      },
      {
        id: "memory-map",
        heading: "2. Unified 4 GB Memory Map",
        paragraphs: [
          "Cortex-M devices expose code, SRAM, peripherals, and system control blocks inside one flat 32-bit address space. Flash typically begins at 0x08000000, SRAM starts at 0x20000000, and memory-mapped peripheral registers live starting at 0x40000000.",
        ],
        code: {
          filename: "stm32_memmap.h",
          language: "c",
          content: `#define FLASH_BASE_ADDR   (0x08000000UL)
#define SRAM_BASE_ADDR    (0x20000000UL)
#define PERIPH_BASE_ADDR  (0x40000000UL)

#define AHB1_BASE_ADDR    (PERIPH_BASE_ADDR + 0x00020000UL)
#define GPIOA_BASE_ADDR   (AHB1_BASE_ADDR   + 0x0000UL)
#define RCC_BASE_ADDR     (AHB1_BASE_ADDR   + 0x3800UL)

/* Enable GPIOA clock on AHB1ENR bit 0 */
#define RCC_AHB1ENR       (*(volatile uint32_t *)(RCC_BASE_ADDR + 0x30UL))
static inline void clock_enable_gpioa(void) {
    RCC_AHB1ENR |= (1UL << 0U);
}`,
        },
      },
      {
        id: "clock-tree",
        heading: "3. Clock Tree & Wait States",
        paragraphs: [
          "Before boosting SYSCLK using the PLL, configure Flash latency wait states and power-regulator voltage scaling. Jumping straight from 16 MHz HSI to 180 MHz PLL without Flash wait states causes corrupted instruction fetches and immediate HardFaults.",
        ],
      },
    ],
  },
  {
    slug: "how-freertos-task-scheduling-works",
    title: "How FreeRTOS Task Scheduling Works",
    category: "RTOS",
    readTime: "7 min read",
    publishedDate: "December 4, 2026",
    author: "Spheronix Firmware Team",
    authorRole: "Real-Time Systems Lab",
    image: "/images/rtos-workstation.jpg",
    excerpt:
      "Learn how preemptive priority-based scheduling, SysTick interrupts, PendSV context switches, and blocked queues keep real-time firmware deterministic.",
    featuredHomepage: true,
    sections: [
      {
        id: "task-states",
        heading: "1. The Four Core Task States",
        paragraphs: [
          "At any instant, every FreeRTOS task sits in one of four states: Running, Ready, Blocked, or Suspended. Well-written embedded applications keep most tasks in the Blocked state waiting on queues, semaphores, or vTaskDelayUntil(), allowing lower-priority work or idle sleep modes to run cleanly.",
        ],
      },
      {
        id: "context-switch",
        heading: "2. Why PendSV Performs the Context Switch",
        paragraphs: [
          "Rather than executing heavy register saves directly inside high-priority hardware ISRs, FreeRTOS sets the lowest-priority PendSV exception pending. Once all urgent interrupts finish, PendSV swaps the current task's PSP (Process Stack Pointer) with the highest-priority Ready task.",
        ],
        code: {
          filename: "rtos_tasks.c",
          language: "c",
          content: `void vSensorTask(void *pvParameters) {
    TickType_t lastWake = xTaskGetTickCount();
    const TickType_t period = pdMS_TO_TICKS(10);

    for (;;) {
        float sample = read_imu_accel_z();
        xQueueSend(xTelemetryQueue, &sample, 0);
        /* Deterministic 100 Hz cadence with zero drift */
        vTaskDelayUntil(&lastWake, period);
    }
}`,
        },
        callout: "Prefer vTaskDelayUntil() over vTaskDelay() for periodic control loops so execution jitter does not accumulate over time.",
      },
      {
        id: "priority-safety",
        heading: "3. Avoiding Starvation & Priority Inversion",
        paragraphs: [
          "Never spin in a busy loop inside a high-priority task, and always guard shared hardware buses with Mutexes rather than binary semaphores so FreeRTOS can temporarily boost lock holders via priority inheritance.",
        ],
      },
    ],
  },
  {
    slug: "uart-spi-and-i2c-communication-explained",
    title: "UART, SPI and I2C Communication Explained",
    category: "Protocols",
    readTime: "6 min read",
    publishedDate: "November 22, 2026",
    author: "Spheronix Firmware Team",
    authorRole: "Hardware Interfaces Lab",
    image: "/images/protocols-boards.jpg",
    excerpt:
      "Compare wiring topology, throughput, clock synchronization, addressing, and real-world debugging checklists for the three essential serial buses.",
    featuredHomepage: true,
    sections: [
      {
        id: "comparison",
        heading: "1. Choosing the Right Bus for Your Board",
        paragraphs: [
          "UART excels for point-to-point debug consoles and GPS/cellular modems with just two wires (TX/RX) and a shared ground. SPI pushes tens of megahertz in full duplex for displays, Flash memories, and high-rate IMUs—at the cost of one chip-select pin per device. I2C trades speed (100–400 kHz typical) for pin efficiency, addressing dozens of sensors over two open-drain lines.",
        ],
      },
      {
        id: "pullups",
        heading: "2. Open-Drain Physics on I2C",
        paragraphs: [
          "I2C devices can only pull SDA and SCL low; external pull-up resistors restore lines to logic HIGH. Weak pull-ups (such as 47 kOhm on long traces) round off rising edges and break 400 kHz Fast Mode timing. Values between 2.2 kOhm and 4.7 kOhm suit most 3.3V short PCB buses.",
        ],
        code: {
          filename: "spi_transfer.c",
          language: "c",
          content: `uint8_t spi_read_reg(uint8_t reg_addr) {
    uint8_t rx = 0;
    gpio_cs_low();                       /* Assert Chip Select */
    spi_txrx(reg_addr | 0x80U);          /* Bit 7 = READ command */
    rx = spi_txrx(0x00U);                /* Dummy byte generates clock */
    gpio_cs_high();                      /* Release Chip Select */
    return rx;
}`,
        },
      },
      {
        id: "debug-checklist",
        heading: "3. Fast Logic Analyzer Debug Checklist",
        paragraphs: [
          "When a peripheral stays silent, verify GND continuity first, check clock polarity/phase (CPOL/CPHA) against the datasheet timing diagram, confirm 7-bit vs 8-bit shifted I2C addresses, and inspect baud-rate error percentages on UART.",
        ],
      },
    ],
  },
  {
    slug: "debugging-arm-cortex-m-hardfaults",
    title: "A Practical Guide to Debugging ARM Cortex-M HardFaults",
    category: "Debugging",
    readTime: "7 min read",
    publishedDate: "November 8, 2026",
    author: "Spheronix Firmware Team",
    authorRole: "Firmware Diagnostics Lab",
    image: "/images/path-labs.jpg",
    excerpt:
      "Stop guessing when firmware jumps to HardFault_Handler. Decode EXC_RETURN, stacked PC, and CFSR bits to find the exact offending C line in under two minutes.",
    sections: [
      {
        id: "stack-frame",
        heading: "1. What Hardware Pushes Before Calling HardFault",
        paragraphs: [
          "On exception entry, the Cortex-M core automatically pushes R0, R1, R2, R3, R12, LR, PC, and xPSR onto whichever stack pointer (MSP or PSP) was active. The saved PC points directly to the faulting instruction.",
        ],
      },
      {
        id: "decode-cfsr",
        heading: "2. Reading CFSR Flags",
        paragraphs: [
          "Inspecting SCB->CFSR (0xE000ED28) splits root causes cleanly across MemManage, BusFault, and UsageFault—exposing stack overflows, null dereferences, unaligned accesses, and invalid branch states instantly.",
        ],
        code: {
          filename: "fault_decode.c",
          language: "c",
          content: `#define SCB_CFSR (*(volatile uint32_t *)0xE000ED28UL)
#define SCB_BFAR (*(volatile uint32_t *)0xE000ED38UL)

uint32_t cfsr = SCB_CFSR;
if (cfsr & (1UL << 15)) {
    /* BFARVALID: faulted bus address is valid in SCB_BFAR */
    volatile uint32_t bad_addr = SCB_BFAR;
    (void)bad_addr;
}`,
        },
      },
    ],
  },
  {
    slug: "esp32-deep-sleep-power-budgeting",
    title: "Designing Battery-Powered ESP32 IoT Nodes Under 50 uA",
    category: "IoT",
    readTime: "6 min read",
    publishedDate: "October 26, 2026",
    author: "Spheronix Firmware Team",
    authorRole: "Connected Systems Lab",
    image: "/images/embedded-linux.jpg",
    excerpt:
      "Practical power optimization tips: picking low-quiescent LDOs, gating sensor rails, cutting Wi-Fi connect time, and measuring true sleep currents accurately.",
    sections: [
      {
        id: "devboard-trap",
        heading: "1. Why Standard Dev Kits Drain Batteries Fast",
        paragraphs: [
          "Even when ESP32 enters 10 uA deep sleep, onboard USB-UART bridges, power LEDs, and high-quiescent regulators easily consume 8–15 mA continuously. Always measure battery performance on stripped low-Iq hardware.",
        ],
      },
      {
        id: "fast-wake",
        heading: "2. Minimizing Radio-On Time",
        paragraphs: [
          "Caching Wi-Fi channel and BSSID inside RTC slow memory eliminates full 2.4 GHz channel scans on wake, cutting active radio energy per transmission by more than 60%.",
        ],
      },
    ],
  },
  {
    slug: "bare-metal-debounce-tutorial",
    title: "Tutorial: Non-Blocking Switch Debouncing Without delay()",
    category: "Tutorials",
    readTime: "5 min read",
    publishedDate: "October 14, 2026",
    author: "Spheronix Firmware Team",
    authorRole: "Foundations Lab",
    image: "/images/arduino-board.jpg",
    excerpt:
      "Replace fragile blocking delay() calls with a clean tick-based state machine that keeps PWM outputs, timers, and serial loops completely responsive.",
    sections: [
      {
        id: "bounce",
        heading: "1. Seeing Mechanical Bounce on a Scope",
        paragraphs: [
          "Physical tactile switches chatter between HIGH and LOW for 5 to 25 milliseconds on every press and release. Polling raw digital pins directly causes phantom multi-clicks.",
        ],
      },
      {
        id: "fsm",
        heading: "2. Minimal Tick-Driven Integrator",
        paragraphs: [
          "Sample buttons on a steady 5 ms hardware timer tick and only toggle the logical state once four consecutive samples agree.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return ARTICLES.filter((a) => a.slug !== article.slug).slice(0, limit);
}

