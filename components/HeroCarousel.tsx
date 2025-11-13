"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "/images/hero/car.webp",
    title: "Моторные масла для легковых автомобилей",
    subtitle:
      "Максимальная защита и производительность в любых условиях Казахстана.",
    button: { text: "Каталог масел", href: "#products", tab: "car" },
  },
  {
    src: "/images/hero/truck.webp",
    title: "Надёжность для грузового транспорта",
    subtitle:
      "Разработано для тяжёлых условий эксплуатации и длительных пробегов.",
    button: { text: "Смотреть ассортимент", href: "#products", tab: "truck" },
  },
  {
    src: "/images/hero/bike.webp",
    title: "Масла для мотоциклов и квадроциклов",
    subtitle:
      "Высокие обороты, динамика и стабильная защита двигателя при любых нагрузках.",
    button: { text: "Смотреть ассортимент", href: "#products", tab: "moto" },
  },
  {
    src: "/images/hero/industrial.webp",
    title: "Промышленные и гидравлические масла",
    subtitle:
      "Надёжная смазка для техники, где важна точность, мощность и долговечность.",
    button: { text: "Подробнее", href: "#products", tab: "industrial" },
  },
  {
    src: "/images/hero/quality.webp",
    title: "Немецкое качество Lub Plus",
    subtitle:
      "Производство в Германии. Проверено временем. Выбрано профессионалами.",
    button: { text: "Связаться с нами", href: "#contacts" },
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    if (isManual) return;
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      7000
    );
    return () => clearInterval(timer);
  }, [isManual]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
    setIsManual(true);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setIsManual(true);
  };

  const handleButtonClick = (href: string, tab?: string) => {
    if (tab) {
      // Прокрутка к секции products и смена таба
      const productsSection = document.getElementById("products");
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
        const url = new URL(window.location.href);
        url.searchParams.set("tab", tab);
        window.history.replaceState({}, "", url);
        window.dispatchEvent(new Event("products-tab-change"));
      }
    } else if (href) {
      // Скролл к любой другой секции
      const targetId = href.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="relative w-full h-[90vh] overflow-hidden" id="home">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/made_germany.png"
            alt="Lub Plus Dealers Partnership"
            width={200}
            height={200}
            className="top-20 left-1/4 -translate-x-1/2 relative z-10"
            priority
          />

          <Image
            src={slides[index].src}
            alt={slides[index].title}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />

          <div className="absolute inset-0 flex flex-col justify-center items-start md:items-center text-left md:text-center px-8 md:px-0">
            <motion.h1
              key={slides[index].title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg max-w-3xl"
            >
              {slides[index].title}
            </motion.h1>
            <p className="text-lg md:text-xl text-gray-200 mt-4 mb-6 max-w-2xl">
              {slides[index].subtitle}
            </p>

            <button
              onClick={() =>
                handleButtonClick(
                  slides[index].button.href,
                  slides[index].button.tab
                )
              }
              className="
    relative overflow-hidden
    bg-primary
    text-white
    
    rounded-lg px-6 py-3 font-semibold
    transition-all duration-500
    hover:text-ring hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]
    hover:border-ring
    hover:bg-primary/90
    before:absolute before:inset-0
    before:bg-linear-to-t before:from-white/20 before:to-transparent
    before:opacity-0 hover:before:opacity-100
    before:transition-opacity before:duration-500
    cursor-pointer
  "
            >
              {slides[index].button.text}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 p-3 rounded-full text-white transition z-20 cursor-pointer"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 p-3 rounded-full text-white transition z-20 cursor-pointer"
      >
        <ChevronRight size={28} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setIndex(i);
              setIsManual(true);
            }}
            className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
              i === index
                ? "bg-primary scale-110"
                : "bg-gray-400/50 hover:bg-primary/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
