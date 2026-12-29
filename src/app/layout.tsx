import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CookiePreferences from "@/components/CookiePreferences";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spheronixtechnology.in"),
  title: {
    default: "Spheronix Embedded Academy | Embedded Systems & Firmware Training",
    template: "%s | Spheronix Embedded Academy",
  },
  description:
    "Master embedded C, STM32 microcontrollers, ARM Cortex-M architecture, FreeRTOS, Embedded Linux, IoT, and PCB design through practical hardware labs by Spheronix Technology Pvt. Ltd., Bengaluru.",
  keywords: [
    "Embedded Systems Training",
    "STM32 Training Bengaluru",
    "FreeRTOS Course",
    "Embedded C Programming",
    "IoT Development",
    "Spheronix Embedded Academy",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Spheronix Embedded Academy",
    title: "Spheronix Embedded Academy | Embedded Systems & Firmware Training",
    description:
      "Practical embedded programming, STM32, ARM Cortex-M, FreeRTOS, Embedded Linux, and IoT training by Spheronix Technology Pvt. Ltd.",
    images: [
      {
        url: "/images/hero-pcb.jpg",
        width: 1920,
        height: 1080,
        alt: "Spheronix Embedded Academy microcontroller development board",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spheronix Embedded Academy | Embedded Systems & Firmware Training",
    description:
      "Master embedded programming, microcontrollers, RTOS, and IoT through hands-on hardware training.",
    images: ["/images/hero-pcb.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0B1B30] antialiased">
        <Header />
        <main className="flex-1 pt-[83px]">{children}</main>
        <Footer />
        <BackToTop />
        <CookiePreferences />
      </body>
    </html>
  );
}
