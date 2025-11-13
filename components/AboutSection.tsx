"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "@/components/Container";

const stats = [
  { id: 1, label: "Лет на рынке", value: 10 },
  { id: 2, label: "Партнёров", value: 120 },
  { id: 3, label: "Дистрибьюторов", value: 15 },
  { id: 4, label: "Довольных клиентов", value: 5000 },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 bg-linear-to-b from-zinc-850 to-background text-foreground relative overflow-hidden"
    >
      <Container className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
        {/* === Left: Image === */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 relative aspect-4/3"
        >
          <Image
            src="/images/oil.webp"
            alt="Lub Plus Kazakhstan"
            fill
            decoding="async"
            className="object-cover rounded-2xl shadow-lg"
            priority
          />
        </motion.div>

        {/* === Right: Text === */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            О компании Lub Plus Kazakhstan
          </h2>
          <p className="text-secondary-foreground/90 leading-relaxed">
            Мы являемся официальным дистрибьютором немецких моторных масел{" "}
            <span className="text-primary font-semibold">LUB PLUS</span> в
            Казахстане. Продукция производится в Германии и соответствует самым
            высоким стандартам качества.
          </p>
          <p className="text-secondary-foreground/80 leading-relaxed">
            Масла <span className="text-accent font-medium">LUB PLUS</span>{" "}
            обеспечивают защиту двигателя, экономию топлива и стабильную работу
            в любых климатических условиях — от морозов до жары.
          </p>

          {/* === Кнопка с улучшенной анимацией === */}
          <motion.a
            href="#products"
            aria-label="Перейти к разделу продукции"
            className=" inline-block  bg-primary hover:bg-primary/80
              text-white px-6 py-3 rounded-lg text-lg font-semibold
              shadow-md hover:shadow-xl
              transform hover:-translate-y-1 hover:scale-105
              transition-all duration-300 ease-out
              cursor-pointer"
          >
            Наша продукция
          </motion.a>
        </motion.div>
      </Container>

      {/* === Stats Section === */}
      <Container className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <h3 className="sr-only">Основные показатели компании</h3>
        {stats.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 + 0.15 * i }}
              className="block text-4xl md:text-5xl font-extrabold text-primary"
            >
              {item.value.toLocaleString("ru-RU")}+
            </motion.span>
            <span className="text-secondary-foreground/80 mt-2 block uppercase text-sm tracking-wide">
              {item.label}
            </span>
          </motion.div>
        ))}
      </Container>

      {/* === Decorative Overlay === */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/40 pointer-events-none"></div>
    </section>
  );
}
