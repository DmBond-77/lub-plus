import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUBPLUS Kazakhstan — Моторные и трансмиссионные масла премиум-класса",
  description:
    "Официальный представитель LUBPLUS в Казахстане. Моторные и трансмиссионные масла, автохимия и смазочные материалы европейского качества. Доставка, поддержка дилеров и прямые поставки со склада в Караганде.",
  keywords: [
    "LUBPLUS",
    "масла",
    "смазочные материалы",
    "автохимия",
    "моторное масло",
    "трансмиссионное масло",
    "дилеры",
    "Караганда",
    "Казахстан",
  ],
  authors: [{ name: "LUBPLUS Kazakhstan", url: "https://lubplus.kz" }],
  creator: "LUBPLUS Kazakhstan",
  publisher: "LUBPLUS Kazakhstan",
  metadataBase: new URL("https://lubplus.kz"),
  openGraph: {
    title: "LUBPLUS Kazakhstan — Премиальные масла",
    description:
      "Произведено в Германии. Разработано для Казахстана. Моторные и трансмиссионные масла LUBPLUS премиум-класса.",
    url: "https://lubplus.kz",
    siteName: "LUBPLUS Kazakhstan",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "LUBPLUS Kazakhstan — премиальные масла. Произведено в Германии. Разработано для Казахстана.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUBPLUS Kazakhstan — премиальные масла",
    description:
      "Произведено в Германии. Разработано для Казахстана. Моторные и трансмиссионные масла LUBPLUS премиум-класса.",
    images: ["/images/og.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/images/favicon.png", type: "image/png" },
    ],
    apple: [{ url: "/images/favicon.png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} antialiased font-sans`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
