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
