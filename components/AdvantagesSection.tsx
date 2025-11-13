"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, animate } from "framer-motion";
import Container from "@/components/Container";
import { Gauge, Droplets, ThermometerSnowflake, Cog } from "lucide-react";

const advantages = [
  {
    id: 1,
    icon: (
      <Gauge
        aria-hidden="true"
        focusable="false"
        className="w-10 h-10 text-ring"
      />
    ),
    title: "Снижение износа",
    description:
      "Современные присадки уменьшают трение и продлевают ресурс двигателя.",
    stat: -40,
    unit: "%",
  },
  {
    id: 2,
    icon: (
      <Droplets
        aria-hidden="true"
        focusable="false"
        className="w-10 h-10 text-ring"
      />
    ),
    title: "Экономия топлива",
    description:
      "Оптимальная вязкость и текучесть обеспечивают до +15% эффективности.",
    stat: 15,
    unit: "%",
  },
  {
    id: 3,
    icon: (
      <ThermometerSnowflake
        aria-hidden="true"
        focusable="false"
        className="w-10 h-10 text-ring"
      />
    ),
    title: "Надёжность при холоде",
    description: "Стабильная работа даже при температуре до −40°C.",
    stat: -40,
    unit: "°C",
  },
  {
    id: 4,
    icon: (
      <Cog
        aria-hidden="true"
        focusable="false"
        className="w-10 h-10 text-ring"
      />
    ),
    title: "Долгий ресурс",
    description:
      "До 10 000 часов работы без потери свойств и стабильности вязкости.",
    stat: 10000,
    unit: " ч",
  },
];

function AnimatedStat({ value, unit }: { value: number; unit: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate(latest) {
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span
      ref={ref}
      className="text-4xl font-bold text-primary mb-2"
      aria-label={`${value}${unit}`}
    >
      {display}
      {unit}
    </span>
  );
}

export default function AdvantagesSection() {
  return (
    <section
      id="advantages"
      className="py-24 border-t border-border bg-background relative overflow-hidden"
      aria-labelledby="advantages-title"
    >
      <Container>
        {/* Заголовок */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            id="advantages-title"
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
          >
            Технологии и преимущества
          </h2>
          <div className="w-24 h-0.5 bg-ring mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Масла <span className="text-primary font-semibold">Lub Plus</span>{" "}
            созданы для стабильной защиты, экономии топлива и уверенного запуска
            в любых условиях.
          </p>
        </motion.div>

        {/* Карточки */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 list-none p-0 m-0">
          {advantages.map((adv, i) => (
            <motion.li
              key={adv.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              aria-label={adv.title}
              className="relative flex flex-col items-center text-center bg-zinc-900/40 rounded-2xl border border-border p-8 
              hover:border-ring hover:shadow-[0_0_20px_rgba(212,175,55,0.25)] 
              transition-all duration-300 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="mb-4"
              >
                {adv.icon}
              </motion.div>

              <AnimatedStat value={adv.stat} unit={adv.unit} />

              <h3 className="text-lg font-semibold text-secondary-foreground mb-2">
                {adv.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-snug">
                {adv.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
