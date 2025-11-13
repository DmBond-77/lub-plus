"use client";

import { motion } from "framer-motion";
import { Download, Truck, Handshake, BadgeCheck, Package } from "lucide-react";
import Container from "@/components/Container";
import Image from "next/image";

export default function DealersSection() {
  return (
    <section
      aria-labelledby="dealers-title"
      id="dealers"
      className="relative overflow-hidden text-foreground py-20 bg-linear-to-b from-zinc-900 to-background"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* === Text === */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2
              id="dealers-title"
              className="text-3xl sm:text-4xl font-bold text-white mb-6"
            >
              Станьте дилером Lub Plus
            </h2>
            <h3 className="sr-only">Преимущества сотрудничества</h3>
            <p className="text-secondary-foreground/90 leading-relaxed mb-6">
              Компания <strong>Lub Plus Kazakhstan</strong> предлагает
              взаимовыгодное сотрудничество по продаже высококачественных
              моторных масел и технических жидкостей. Мы поддерживаем наших
              партнёров рекламными материалами, консультациями и гибкими
              условиями поставок.
            </p>
            <ul className="space-y-4 mb-8 text-secondary-foreground/90">
              <li className="flex items-center gap-3">
                <BadgeCheck className="text-ring shrink-0" size={20} />
                <span>Сертифицированная продукция европейского качества</span>
              </li>
              <li className="flex items-center gap-3">
                <Truck className="text-ring shrink-0" size={20} />
                <span>Прямая поставка со склада в Казахстане</span>
              </li>
              <li className="flex items-center gap-3">
                <Package className="text-ring shrink-0" size={20} />
                <span>Поддержка дилеров и рекламные материалы</span>
              </li>
              <li className="flex items-center gap-3">
                <Handshake className="text-ring shrink-0" size={20} />
                <span>Индивидуальные условия сотрудничества</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-5">
              <a
                href="/files/oil_catalog.pdf"
                className=" flex items-center gap-2    bg-primary hover:bg-primary/80
              text-white px-6 py-3 rounded-lg text-lg font-semibold
              shadow-md hover:shadow-xl
              transform hover:-translate-y-1 hover:scale-105
              transition-all duration-300 ease-out
              cursor-pointer"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={18} />
                Скачать каталог
              </a>
              <a
                href="#contacts"
                className="inline-flex items-center gap-2 border border-primary duration-500 transition-all text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-ring hover:text-primary-foreground"
              >
                <Handshake size={18} />
                Связаться с нами
              </a>
            </div>
          </motion.div>

          {/* === Image === */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className=" aspect-4/3 relative rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/certificate.webp"
                alt="Lub Plus Dealers Partnership"
                fill
                className="object-cover"
                priority
              />
              <Image
                src="/images/made_germany.png"
                alt="Lub Plus Dealers Partnership"
                width={200}
                height={200}
                className="top-0 left-0 absolute "
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/70 via-background/20 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* === Certificates Row === */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16"
        >
          {[
            { src: "/images/cert-iso.webp", alt: "ISO Certificate" },
            { src: "/images/cert-quality.webp", alt: "Quality Assurance" },
            { src: "/images/cert-eu.webp", alt: "European Standards" },
          ].map((cert, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden shadow-md bg-card/10 backdrop-blur-sm hover:shadow-lg transition-all"
            >
              <Image
                src={cert.src}
                alt={cert.alt}
                width={400}
                height={280}
                className="object-cover w-full h-56"
              />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
