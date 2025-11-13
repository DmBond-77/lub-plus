"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Container from "@/components/Container";
import SocialIcons from "./SocialIcons";

export default function ContactSection() {
  return (
    <section
      id="contacts"
      className="relative bg-linear-to-b from-zinc-950 to-background text-white py-20 overflow-hidden"
    >
      <Container className=" relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
        >
          Контакты
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-lg"
        >
          {/* Address */}
          <address
            className="flex items-start space-x-4"
            aria-label="Адрес магазинов"
          >
            <div
              className="p-3 rounded-xl bg-zinc-800"
              aria-hidden="true"
              role="img"
            >
              <MapPin className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-1">Адрес</h3>
              <p className="text-zinc-300 leading-snug">
                г. Караганда, ул. Ермекова 15
                <br />и пр. Строителей 17/2
              </p>
            </div>
          </address>
          {/* Phones */}
          <div className="flex items-start space-x-4">
            <div
              className="p-3 rounded-xl bg-zinc-800"
              aria-hidden="true"
              role="img"
            >
              <Phone className="w-6 h-6 text-ring" />
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-1">Телефоны</h3>
              <p className="text-zinc-300 leading-snug">
                <a
                  href="tel:+77071234567"
                  className="hover:text-ring transition"
                >
                  +7 (707) 123-45-67
                </a>
                <br />
                <a
                  href="tel:+77212345678"
                  className="hover:text-ring transition"
                >
                  +7 (7212) 34-56-78
                </a>
              </p>
            </div>
          </div>
          {/* Email */}
          <div className="flex items-start space-x-4">
            <div
              className="p-3 rounded-xl bg-zinc-800"
              aria-hidden="true"
              role="img"
            >
              <Mail className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-1">E-mail</h3>
              <p className="text-zinc-300">
                <a
                  href="mailto:info@lubplus.kz"
                  className="hover:text-ring transition"
                >
                  info@lubplus.kz
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-xl bg-zinc-800">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-1">Часы работы</h3>
              <p className="text-zinc-300 leading-snug">
                Пн-Сб: 09:00 – 19:00
                <br />
                Вс: выходной
              </p>
            </div>
          </div>
          <div className="">
            <h3 className="font-semibold text-xl mb-3">
              Мы в социальных сетях
            </h3>
            <SocialIcons className="" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 rounded-2xl overflow-hidden shadow-xl border border-zinc-800 "
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2575.263637358035!2d73.09401571243299!3d49.79991107135628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4243473b5d91247f%3A0x8665f9746507e2d6!2z0YPQuy4g0JXRgNC80LXQutC-0LLQsCAxNSwg0JrQsNGA0LDQs9Cw0L3QtNCwIDEwMDAwMA!5e0!3m2!1sru!2skz!4v1762946623898!5m2!1sru!2skz"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Карта: Ермекова 15, Караганда"
          ></iframe>
        </motion.div>
      </Container>
    </section>
  );
}
