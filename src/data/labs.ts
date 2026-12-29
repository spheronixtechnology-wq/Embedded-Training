export interface LabChallenge {
  id: string;
  track: "embedded-c" | "arduino" | "stm32" | "iot" | "debugging";
  trackLabel: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  objective: string;
  hardware: string;
  tags: string[];
  codeSnippet: string;
  filename: string;
  language: string;
  expectedOutcome: string;
  hints: string[];
}

export const LAB_TRACKS = [
  { id: "all", label: "All Labs" },
  { id: "embedded-c", label: "Embedded C Lab" },
  { id: "arduino", label: "Arduino Lab" },
  { id: "stm32", label: "STM32 Lab" },
  { id: "iot", label: "IoT Lab" },
  { id: "debugging", label: "Firmware Debugging" },
];

export const LAB_CHALLENGES: LabChallenge[] = [
  {
    id: "lab-bitwise-gpio",
    track: "embedded-c",
    trackLabel: "Embedded C Lab",
    title: "Atomic Bit-Masking for Memory-Mapped GPIO Registers",
    difficulty: "Beginner",
    duration: "35 min",
    objective:
      "Configure pin PA5 as a push-pull output without altering neighboring configuration bits using safe bitwise masking and volatile pointers.",
    hardware: "Any ARM Cortex-M board or host simulator",
    tags: ["Pointers", "Volatile", "Bitwise"],
    filename: "gpio_reg_init.c",
    language: "c",
    expectedOutcome: "Only bits [11:10] of MODER become 0b01; PA5 toggles cleanly at 2 Hz.",
    hints: [
      "Always clear the target 2-bit field with ~(0x3UL << (pin * 2)) before OR-ing the new mode.",
      "Qualify memory-mapped register pointers with volatile so the compiler preserves every write.",
    ],
    codeSnippet: `#include <stdint.h>

#define GPIOA_BASE   (0x40020000UL)
#define GPIOA_MODER  (*(volatile uint32_t *)(GPIOA_BASE + 0x00UL))
#define GPIOA_BSRR   (*(volatile uint32_t *)(GPIOA_BASE + 0x18UL))

void gpioa_init_output(uint8_t pin) {
    /* Clear mode bits for selected pin, then set 0b01 (Output) */
    GPIOA_MODER &= ~(0x3UL << (pin * 2U));
    GPIOA_MODER |=  (0x1UL << (pin * 2U));
}

void gpioa_write(uint8_t pin, uint8_t high) {
    /* Atomic set (bits 0..15) or reset (bits 16..31) */
    GPIOA_BSRR = high ? (1UL << pin) : (1UL << (pin + 16U));
}`,
  },
  {
    id: "lab-arduino-debounce",
    track: "arduino",
    trackLabel: "Arduino Lab",
    title: "Non-Blocking Push-Button Debounce State Machine",
    difficulty: "Beginner",
    duration: "30 min",
    objective:
      "Eliminate mechanical switch bounce without calling blocking delay(), preserving loop responsiveness for PWM dimming and serial logging.",
    hardware: "Arduino Uno, tactile switch, 10k resistor, LED",
    tags: ["State Machine", "millis()", "Input"],
    filename: "debounce_fsm.ino",
    language: "cpp",
    expectedOutcome: "Each physical press increments the counter exactly once with zero missed PWM updates.",
    hints: [
      "Store the timestamp whenever the raw reading changes from the previous reading.",
      "Only commit a state change after (millis() - lastChangeMs) >= 35UL.",
    ],
    codeSnippet: `const uint8_t BTN_PIN = 2;
const uint32_t DEBOUNCE_MS = 35;

uint8_t stableState = HIGH;
uint8_t lastRawState = HIGH;
uint32_t lastBounceMs = 0;

bool read_button_pressed(void) {
    uint8_t raw = digitalRead(BTN_PIN);
    if (raw != lastRawState) {
        lastBounceMs = millis();
        lastRawState = raw;
    }
    if ((millis() - lastBounceMs) >= DEBOUNCE_MS && raw != stableState) {
        stableState = raw;
        return (stableState == LOW); /* Active-low button press */
    }
    return false;
}`,
  },
  {
    id: "lab-stm32-dma-uart",
    track: "stm32",
    trackLabel: "STM32 Lab",
    title: "Zero-Copy UART RX Ring Buffer with IDLE Line Interrupt",
    difficulty: "Intermediate",
    duration: "75 min",
    objective:
      "Receive variable-length telemetry packets over USART2 using circular DMA paired with the IDLE line interrupt so CPU usage stays under 2%.",
    hardware: "STM32 Nucleo-F446RE & USB-UART bridge",
    tags: ["DMA", "USART", "IDLE IRQ"],
    filename: "uart_idle_dma.c",
    language: "c",
    expectedOutcome: "Variable packets from 4 to 128 bytes parsed accurately with zero dropped characters at 921600 baud.",
    hints: [
      "Track the last processed DMA write index and subtract DMA_NDTR from RX_BUF_SIZE.",
      "Handle buffer wrap-around cleanly in two contiguous memcpy segments.",
    ],
    codeSnippet: `#define RX_BUF_SIZE 256U

static uint8_t  rx_dma_buf[RX_BUF_SIZE];
static uint16_t rx_old_pos = 0;

void uart_idle_process(uint16_t ndtr_remaining) {
    uint16_t pos = (uint16_t)(RX_BUF_SIZE - ndtr_remaining);
    if (pos == rx_old_pos) return;

    if (pos > rx_old_pos) {
        app_consume_bytes(&rx_dma_buf[rx_old_pos], pos - rx_old_pos);
    } else {
        app_consume_bytes(&rx_dma_buf[rx_old_pos], RX_BUF_SIZE - rx_old_pos);
        if (pos > 0) {
            app_consume_bytes(&rx_dma_buf[0], pos);
        }
    }
    rx_old_pos = pos;
}`,
  },
  {
    id: "lab-iot-mqtt-backoff",
    track: "iot",
    trackLabel: "IoT Lab",
    title: "Resilient ESP32 MQTT Telemetry with Exponential Backoff",
    difficulty: "Intermediate",
    duration: "60 min",
    objective:
      "Design a reconnect loop for an ESP32 sensor node that survives router outages without exhausting battery or flooding the broker.",
    hardware: "ESP32-DevKitC, BME280 sensor, MQTT broker",
    tags: ["ESP32", "MQTT", "Low Power"],
    filename: "mqtt_backoff.c",
    language: "c",
    expectedOutcome: "Reconnect intervals scale 2s -> 4s -> 8s up to 60s max cap and reset cleanly on CONNACK.",
    hints: [
      "Add +/-15% random jitter so fleets of devices do not reconnect simultaneously after a power cut.",
      "Persist unsent telemetry samples inside a bounded ring buffer in RTC slow memory.",
    ],
    codeSnippet: `static uint32_t next_retry_ms(uint32_t attempt) {
    uint32_t base = 2000UL;
    uint32_t max_delay = 60000UL;
    uint32_t exp_shift = (attempt > 5U) ? 5U : attempt;
    uint32_t delay = base << exp_shift;
    return (delay > max_delay) ? max_delay : delay;
}`,
  },
  {
    id: "lab-debug-hardfault",
    track: "debugging",
    trackLabel: "Firmware Debugging",
    title: "Triage a Cortex-M HardFault via Stacked PC & CFSR",
    difficulty: "Advanced",
    duration: "50 min",
    objective:
      "Extract the exact faulting instruction address (PC), link register (LR), and Configurable Fault Status Register (CFSR) from an unaligned pointer crash.",
    hardware: "STM32 board with ST-Link SWD debugger",
    tags: ["HardFault", "SWD", "CFSR"],
    filename: "fault_handler.c",
    language: "c",
    expectedOutcome: "Pinpoint the exact C source line triggering the fault using addr2line on the captured PC.",
    hints: [
      "Inspect bit 2 of EXC_RETURN in LR to determine whether MSP or PSP holds the exception stack frame.",
      "Read CFSR at 0xE000ED28 to distinguish UsageFault, BusFault, and MemManage faults.",
    ],
    codeSnippet: `#include <stdint.h>

#define SCB_CFSR (*(volatile uint32_t *)0xE000ED28UL)

void hardfault_inspect(uint32_t *stack_frame) {
    volatile uint32_t r0   = stack_frame[0];
    volatile uint32_t lr   = stack_frame[5];
    volatile uint32_t pc   = stack_frame[6];
    volatile uint32_t psr  = stack_frame[7];
    volatile uint32_t cfsr = SCB_CFSR;

    (void)r0; (void)lr; (void)pc; (void)psr; (void)cfsr;
    __asm volatile ("bkpt #0"); /* Halt debugger for inspection */
}`,
  },
  {
    id: "lab-rtos-priority-inversion",
    track: "stm32",
    trackLabel: "STM32 Lab",
    title: "Diagnose & Fix Priority Inversion with Mutex Inheritance",
    difficulty: "Advanced",
    duration: "65 min",
    objective:
      "Reproduce classic Mars Pathfinder-style priority inversion across three FreeRTOS tasks and eliminate jitter by replacing a binary semaphore with a mutex.",
    hardware: "STM32 board + 2-channel logic analyzer",
    tags: ["FreeRTOS", "Mutex", "Timing"],
    filename: "priority_inversion.c",
    language: "c",
    expectedOutcome: "High-priority control task completes within 1.2 ms deadline under heavy medium-task load.",
    hints: [
      "Toggle GPIO pins inside each task to visualize scheduling preemption directly on the logic analyzer.",
      "Binary semaphores do not perform priority inheritance; FreeRTOS mutexes do.",
    ],
    codeSnippet: `SemaphoreHandle_t bus_lock;

void init_sync(void) {
    /* Use Mutex (priority inheritance) instead of binary semaphore */
    bus_lock = xSemaphoreCreateMutex();
}

void high_prio_task(void *arg) {
    for (;;) {
        if (xSemaphoreTake(bus_lock, pdMS_TO_TICKS(10)) == pdTRUE) {
            spi_transfer_frame();
            xSemaphoreGive(bus_lock);
        }
        vTaskDelay(pdMS_TO_TICKS(5));
    }
}`,
  },
];

